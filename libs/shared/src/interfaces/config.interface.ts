export interface AnimeDataProviders {
  aniList: {
    baseURL: string;
  };
}

export interface Application {
  RIDER_SERVICE_PORT: number;
  LOGGGING_SERVICE_PORT: number;
  API_GATEWAY_PORT: number;
}

export interface Encryption {
  salt: number;
  hashsalt: number;
  algorithm: string;
  key: string;
}

export interface Client {
  baseURL: string;
}

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export interface JwtOptions {
  secret: string;
  expiresIn: string | number;
}

export interface EmailDeliveryProvider {
  brevo: {
    baseURL: string;
    apiKey: string;
    senderEmail: string;
    senderName: string;
  };
}

export interface GoogleOAuthConfig {
  clientID: string;
  clientSecret: string;
  callbackURL: string;
}

export interface RedisConfig {
  url: string;
}

export interface ConfigInterface {
  app: Application;
  mongo_uri: string;
  NODE_ENV: string;
  encrypt: Encryption;
  client: Client;
  jwToken: JwtOptions;
  cloudinary: CloudinaryConfig;
  animeProvider: AnimeDataProviders;
  emailDeliveryPovider: EmailDeliveryProvider;
  googleOAuth: GoogleOAuthConfig;
  redis: RedisConfig;
}
