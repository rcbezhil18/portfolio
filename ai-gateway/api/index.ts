import { handleGatewayRequest } from "../src/core";

export const config = {
  runtime: "edge",
};

export default function handler(request: Request): Promise<Response> {
  return handleGatewayRequest(request, {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
    GEMINI_FAST_MODEL: process.env.GEMINI_FAST_MODEL,
    GEMINI_REASONING_MODEL: process.env.GEMINI_REASONING_MODEL,
  });
}
