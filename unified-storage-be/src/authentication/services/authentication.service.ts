import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/services/users.service';
import { LoginInputDto } from '../dtos/login.input.dto';
import * as bcrypt from 'bcrypt';
import { User } from 'src/users/entities/users.entity';
import { JwtService } from '@nestjs/jwt';
import { LoginOutputDto } from '../dtos/login.output.dto';
import { RegisterInputDto } from '../dtos/register.input.dto';
import { CreateUserInputDto } from 'src/users/dtos/create-user.input.dto';

@Injectable()
export class AuthenticationService {
    constructor(private readonly usersService: UsersService,
                private readonly jwtService: JwtService
    ) {}

    async register(registerInputDto: RegisterInputDto): Promise<User> {
        let user: CreateUserInputDto = {
            name: registerInputDto.name,
            email: registerInputDto.email,
            username: registerInputDto.username,
            password: registerInputDto.password
        }
        return this.usersService.createUser(user)
    }

    async login(loginInputDto: LoginInputDto): Promise<LoginOutputDto> {
        let user: User = await this.usersService.findUserByUsername(loginInputDto.username);

        // check if user exists with username
        if(!user) {
            throw new UnauthorizedException("Wrong credentials")
        }
        
        //check if password matches the password of the user
        if(!bcrypt.compare(loginInputDto.password, user.password)) {
            throw new UnauthorizedException("Wrong credentials")
        }
        
        // generate jwts 
        return  {
            accessToken: await this.jwtService.signAsync({ sub: user.id, username: user.username })
        }
    }
}