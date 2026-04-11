import { Module } from '@nestjs/common';
import { ProvidersModule } from './providers/providers.module';
import { OauthModule } from './oauth/oauth.module';

@Module({
  imports: [ProvidersModule, OauthModule]
})
export class IntegrationsModule {}
