import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

const app = await NestFactory.create(AppModule);

const frontendOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:3000",
  "https://my-app-delta-sepia-10.vercel.app/"
].filter(Boolean);

app.enableCors({
  origin: frontendOrigins,
  credentials: true,
  methods: ["GET", "POST", "PATCH", "OPTIONS"],
});

const port = Number(process.env.PORT) || 3001;
await app.listen(port, "0.0.0.0");