import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';

import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';
import { BookingStatus } from './enums/booking-status.enum';

import { ServicesService } from '../services/services.service';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,

    private readonly servicesService: ServicesService,
  ) {}

  async create(dto: CreateBookingDto) {
    // Business Rule 1: Service must exist
    const service = await this.servicesService.findOne(dto.serviceId);

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Business Rule 2: Booking date cannot be in the past
    const bookingDate = new Date(dto.bookingDate);
    const today = new Date();

    bookingDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (bookingDate < today) {
      throw new BadRequestException(
        'Booking date cannot be in the past',
      );
    }

    // Bonus: Prevent duplicate booking
    const existingBooking =
      await this.bookingRepository.findOne({
        where: {
          serviceId: dto.serviceId,
          bookingDate: dto.bookingDate,
          bookingTime: dto.bookingTime,
        },
      });

    if (existingBooking) {
      throw new BadRequestException(
        'This service is already booked for the selected date and time',
      );
    }

    const booking = this.bookingRepository.create({
      ...dto,
      service,
      status: BookingStatus.PENDING,
    });

    return this.bookingRepository.save(booking);
  }

  findAll() {
    return this.bookingRepository.find({
      order: {
        bookingDate: 'ASC',
      },
    });
  }

  async findOne(id: number) {
    const booking =
      await this.bookingRepository.findOne({
        where: { id },
      });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  async updateStatus(
    id: number,
    dto: UpdateBookingStatusDto,
  ) {
    const booking = await this.findOne(id);

    // Business Rule 3
    if (
      booking.status === BookingStatus.CANCELLED &&
      dto.status === BookingStatus.COMPLETED
    ) {
      throw new BadRequestException(
        'Cancelled bookings cannot be completed',
      );
    }

    booking.status = dto.status;

    return this.bookingRepository.save(booking);
  }

  async cancelBooking(id: number) {
    const booking = await this.findOne(id);

    booking.status = BookingStatus.CANCELLED;

    return this.bookingRepository.save(booking);
  }

  async search(keyword: string) {
    return this.bookingRepository.find({
      where: [
        {
          customerName: Like(`%${keyword}%`),
        },
        {
          customerEmail: Like(`%${keyword}%`),
        },
      ],
    });
  }

  async filter(status: BookingStatus) {
    return this.bookingRepository.find({
      where: {
        status,
      },
    });
  }
}