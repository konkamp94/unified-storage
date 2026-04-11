import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationModule } from './authentication/authentication.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/users.entity';
import { IntegrationsModule } from './integrations/integrations.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      password: 'postgres',
      username: 'postgres',
      entities: [User],
      database: 'unified-storage',
      synchronize: true,
      logging: true,
    }),
    AuthenticationModule,
    UsersModule,
    IntegrationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
