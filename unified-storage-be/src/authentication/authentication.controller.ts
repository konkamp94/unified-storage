import { Controller, Post, Body } from "@nestjs/common";
import { AuthenticationService } from "./services/authentication.service";
import { LoginInputDto } from "./dtos/login.input.dto";
import { LoginOutputDto } from "./dtos/login.output.dto";
import { RegisterInputDto } from "./dtos/register.input.dto";

@Controller("auth")
export class AuthenticationController {
    constructor(private readonly service: AuthenticationService) {}

    @Post("register")
    async register(@Body() registerInputDto: RegisterInputDto) {
        return this.service.register(registerInputDto);
    }

    @Post("login")
    async login(@Body() loginInputDto: LoginInputDto): Promise<LoginOutputDto> {
        return this.service.login(loginInputDto);
    }
}