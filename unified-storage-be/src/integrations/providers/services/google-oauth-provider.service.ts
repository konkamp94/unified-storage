import { OauthProviderServiceI } from "../interfaces/oauth-provider.interface";
import { OAuthUser } from "../types/oauth-user.type";

export class GoogleOauthProviderService implements OauthProviderServiceI{
    
    getAuthorizationUrl(): string {
        throw new Error("Method not implemented.");
    }

    callback(code: string): Promise<OAuthUser> {
        throw new Error("Method not implemented.");
    }

    getProviderName(): string {
        throw new Error("Method not implemented.");
    }
    
}