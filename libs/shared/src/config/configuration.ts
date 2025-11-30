import { ConfigInterface } from '../interfaces/config.interface';

const configuration = (): ConfigInterface => ({
  app: {
    RIDER_SERVICE_PORT: Number.parseInt(process.env.RIDER_SERVICE_PORT!, 10),
    LOGGGING_SERVICE_PORT: Number.parseInt(
      process.env.LOGGGING_SERVICE_PORT!,
      10,
    ),
    API_GATEWAY_PORT: Number.parseInt(process.env.API_GATEWAY_PORT!, 10),
  },
  mongo_uri: process.env.MONGODB_URI as string,
  NODE_ENV: 'development',
  encrypt: {
    salt: Number(process.env.SALT_ROUNDS),
    hashsalt: Number(process.env.HASH_SECRET),
    algorithm: String(process.env.ALGORITHM),
    key: String(process.env.ENCRYPTION_KEY),
  },
  client: {
    baseURL: String(process.env.FRONTEND_BASE_URL),
  },
  jwToken: {
    secret: process.env.JWT_SECRET || '',
    expiresIn: process.env.JWT_EXPIRES_IN!,
  },
  cloudinary: {
    cloudName: String(process.env.CLOUDINARY_CLOUD_NAME),
    apiKey: String(process.env.CLOUDINARY_API_KEY),
    apiSecret: String(process.env.CLOUDINARY_API_SECRET),
  },
  animeProvider: {
    aniList: {
      baseURL: process.env.ANILIST_BASE_URL || 'https://graphql.anilist.co',
    },
  },

  emailDeliveryPovider: {
    brevo: {
      baseURL:
        (process.env.BREVO_BASE_URL as string) || 'https://api.brevo.com/v3',
      apiKey: process.env.BREVO_API_KEY as string,
      senderEmail: process.env.BREVO_SENDER_EMAIL as string,
      senderName: process.env.BREVO_SENDER_NAME as string,
    },
  },

  googleOAuth: {
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL:
      process.env.GOOGLE_CALLBACK_URL ||
      'http://localhost:3001/api/auth/callback/google',
  },
  redis: {
    url: process.env.REDIS_URL ?? 'redis://localhost:6379',
  },
});
export default configuration;
