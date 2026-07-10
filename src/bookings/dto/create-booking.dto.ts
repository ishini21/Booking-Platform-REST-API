import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateBookingDto {
  @IsString()
  customerName: string;

  @IsEmail()
  customerEmail: string;

  @IsString()
  customerPhone: string;

  @IsNumber()
  serviceId: number;

  @IsString()
  bookingDate: string;

  @IsString()
  bookingTime: string;

  @IsOptional()
  @IsString()
  notes?: string;
}