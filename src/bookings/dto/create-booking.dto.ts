import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {

  @ApiProperty({
    example: 'John Doe',
  })
  @IsString()
  customerName: string;

  @ApiProperty({
    example: 'john@gmail.com',
  })
  @IsEmail(
    {},
    {
      message: 'Please enter a valid email address',
    },
  )
  customerEmail: string;

  @ApiProperty({
    example: '0771234567',
  })
  @Matches(/^[0-9]{10}$/, {
    message: 'Phone number must contain exactly 10 digits',
  })
  customerPhone: string;

  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  serviceId: number;

  @ApiProperty({
    example: '2026-07-20',
  })
  @IsString()
  bookingDate: string;

  @ApiProperty({
    example: '10:00',
  })
  @IsString()
  bookingTime: string;

  @ApiProperty({
    example: 'Morning appointment',
    required: false,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}