import { IsEnum, IsNumber, IsString, IsNotEmpty, IsOptional } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export enum PaymentMethod {
  PIX = 'pix',
  CREDIT_CARD = 'credit_card',
  BOLETO = 'boleto',
  CRYPTO = 'crypto',
}

export class CreatePaymentDto {
  @ApiProperty({ description: 'ID do merchant' })
  @IsString()
  @IsNotEmpty()
  merchantId: string

  @ApiProperty({ description: 'Valor em reais' })
  @IsNumber()
  value: number

  @ApiProperty({ enum: PaymentMethod, description: 'Método de pagamento' })
  @IsEnum(PaymentMethod)
  method: PaymentMethod

  @ApiProperty({ description: 'Descrição do pagamento', required: false })
  @IsOptional()
  @IsString()
  description?: string

  @ApiProperty({ description: 'Dados do cartão (apenas para credit_card)', required: false })
  @IsOptional()
  card?: {
    number: string
    expiry: string
    cvv: string
    holderName: string
  }
}