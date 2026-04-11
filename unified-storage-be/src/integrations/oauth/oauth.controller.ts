import { Controller, Get } from "@nestjs/common";

@Controller("oauth")
export class OauthController {
    @Get(":provider/auth-url")
    getAuthorizationUrl
}