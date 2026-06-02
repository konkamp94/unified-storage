import { OAuthUser } from "../types/oauth-user.type";

export interface OauthProviderServiceI {
    getAuthorizationUrl(): string;
    callback(code: string): Promise<OAuthUser>;
    getProviderName(): string;
}