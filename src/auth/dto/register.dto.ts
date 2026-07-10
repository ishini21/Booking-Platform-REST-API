import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {

  @ApiProperty({
    example: 'Rashin Silva',
  })
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({
    example: 'rahin@gmail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Password123',
  })
  @MinLength(6,{
 message:"Password must be at least 6 characters"
})
  password: string;
}