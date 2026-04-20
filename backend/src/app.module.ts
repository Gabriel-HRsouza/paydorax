import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ScheduleModule } from '@nestjs/schedule'
import { RedisModule } from '@nestjs-modules/ioredis'
import { PaymentModule } from './payment/payment.module'
import { AuthModule } from './auth/auth.module'
import { MerchantModule } from './merchant/merchant.module'
import { AdminModule } from './admin/admin.module'
import { WebhookModule } from './webhook/webhook.module'
import { entities } from './entities'
import { FraudDetectionService } from './services/fraud-detection.service'

@Module({
  imports: [
    // Configuração global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Banco de dados PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'paydora'),
        password: configService.get('DB_PASSWORD', 'password'),
        database: configService.get('DB_NAME', 'paydorax'),
        entities,
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),

    // Redis para cache e sessões
    RedisModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'single',
        url: configService.get('REDIS_URL', 'redis://localhost:6379'),
        options: {
          retryDelayOnFailover: 100,
          maxRetriesPerRequest: 3,
        },
      }),
      inject: [ConfigService],
    }),

    // Agendador para tarefas (chargebacks, relatórios)
    ScheduleModule.forRoot(),

    // Módulos da aplicação
    PaymentModule,
    AuthModule,
    MerchantModule,
    AdminModule,
    WebhookModule,
  ],
  providers: [FraudDetectionService],
})
export class AppModule {}