import { NestFactory } from '@nestjs/core'
import { ValidationPipe, Logger } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'
import { setupCors } from './config/cors.config'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  
  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }))

  // CORS
  setupCors(app)

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('PaydoraX API')
    .setDescription('API completa do gateway de pagamento PaydoraX')
    .setVersion('1.0')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api-docs', app, document)

  const logger = new Logger('Bootstrap')
  await app.listen(3001)
  logger.log(`🚀 PaydoraX API rodando em http://localhost:3001`)
  logger.log(`📚 Documentação Swagger: http://localhost:3001/api-docs`)
}

bootstrap()