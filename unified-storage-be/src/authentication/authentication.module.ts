import { Module } from '@nestjs/common';
import { AuthenticationService } from './services/authentication.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthenticationController } from './authentication.controller';
@Module({
    imports: [
        UsersModule,
        JwtModule.register({
            global: true,
            secret: 'secret',
            signOptions: { expiresIn: '100d' },
        })
    ],
    providers: [AuthenticationService],
    controllers: [AuthenticationController]
})
export class AuthenticationModule { }
