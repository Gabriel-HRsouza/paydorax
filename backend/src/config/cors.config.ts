import { INestApplication } from '@nestjs/common';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
declare const process: any; 

export function setupCors(app: INestApplication): void {
  const corsOptions: CorsOptions = {
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      // Permitir todos em desenvolvimento
      if (process.env.NODE_ENV === 'development') {
        callback(null, true);
        return;
      }

      // Lista de domínios permitidos em produção
      const allowedOrigins = [
        'https://paydorax.com',
        'https://app.paydorax.com',
        'https://dashboard.paydorax.com',
        'http://localhost:3000', // Frontend local
        'http://localhost:3001', // API local
      ];

      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };

  app.enableCors(corsOptions);
}