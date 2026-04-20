import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Query,
  Headers,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common'
import { PaymentService } from './payment.service'
import { CreatePaymentDto } from './dto/create-payment.dto'
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@ApiTags('Payments')
@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Criar pagamento' })
  @ApiResponse({
    status: 200,
    description: 'Pagamento criado com sucesso',
  })
  async createPayment(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentService.createPayment(createPaymentDto)
  }

  @Post('pix')
  @ApiOperation({ summary: 'Gerar QR Code PIX' })
  async generatePix(@Body() body: { value: number; merchantId: string }) {
    return this.paymentService.generatePix(body.value, body.merchantId)
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async webhook(@Body() body: any, @Headers('x-paydorax-signature') signature: string) {
    return this.paymentService.handleWebhook(body, signature)
  }

  @Get(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Consultar status do pagamento' })
  async getPaymentStatus(@Param('id') id: string) {
    return this.paymentService.getPaymentStatus(id)
  }
}