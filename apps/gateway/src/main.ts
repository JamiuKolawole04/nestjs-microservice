/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { NestFactory } from '@nestjs/core';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { ConfigService } from '@nestjs/config';

import { GatewayModule } from './gateway.module';
import { Application, ConfigInterface } from '@app/shared';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);

  app.enableCors();

  // Proxy to Rider Service
  const riderProxy = createProxyMiddleware({
    target: 'http://localhost:8001',
    changeOrigin: true,
    pathRewrite: {
      '^/api/riders': '/rider',
    },
  });

  const riderCoordinatesProxy = createProxyMiddleware({
    target: 'http://localhost:8002',
    changeOrigin: true,
    pathRewrite: {
      '^/api/rider-coordinates': '/',
    },
  });

  app.use('/api/riders', riderProxy);
  app.use('/api/rider-coordinates', riderCoordinatesProxy);

  const configService = app.get<ConfigService<ConfigInterface>>(ConfigService);
  const { API_GATEWAY_PORT } = configService.get<Application>('app')!;

  await app.listen(API_GATEWAY_PORT);

  console.log(
    `🚀 API Gateway running on: http://localhost:${API_GATEWAY_PORT}`,
  );
}
void bootstrap();
