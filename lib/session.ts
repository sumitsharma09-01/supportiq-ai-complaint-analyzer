import { SessionOptions } from "iron-session";

export interface SessionData {
  userId?: number;
  email?: string;
  isLoggedIn: boolean;
}

export const sessionOptions: SessionOptions = {
  password: "supportiq-secret-password-minimum-32-characters",
  cookieName: "supportiq-session",
  cookieOptions: {
    secure: false,
  },
};