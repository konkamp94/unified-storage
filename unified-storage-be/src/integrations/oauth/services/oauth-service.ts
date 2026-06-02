import { Injectable } from "@nestjs/common";
import { OauthProviderName } from "../dtos/oauth-provider-name.param";
import { AuthorizationUrlOutputDto } from "../dtos/authorization-url.output.dto";

@Injectable()
export class OauthService {
    getAuthorizationUrl(providerName: OauthProviderName): AuthorizationUrlOutputDto {
        return {authorizationUrl: "authUrl"}
    }
}