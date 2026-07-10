import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @IsString()
  customerName: string;

  @ApiProperty({
 example:"john@gmail.com"
})
@IsEmail({},{
 message:"Please enter a valid email address"
})

 @ApiProperty({
   example:"0771234567"
})
@Matches(/^[0-9]{10}$/)
customerPhone:string;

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