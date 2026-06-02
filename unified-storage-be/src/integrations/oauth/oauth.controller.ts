import { Controller, Get, Param } from "@nestjs/common";
import { OauthProviderName } from "./dtos/oauth-provider-name.param";
import { AuthorizationUrlOutputDto } from "./dtos/authorization-url.output.dto";
import { OauthService } from "./services/oauth-service";

@Controller("oauth")
export class OauthController {
    constructor(private readonly oauthService: OauthService) {}

    @Get(":provider/auth-url")
    async getAuthorizationUrl(@Param() providerName: OauthProviderName): Promise<AuthorizationUrlOutputDto> {
        return this.oauthService.getAuthorizationUrl(providerName);
    }
}