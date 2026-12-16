import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

const app = await NestFactory.create(AppModule);
app.enableCors({ origin: "http://localhost:3000", credentials: true, methods: ["GET", "POST", "PATCH", "OPTIONS"] });
const port = Number(process.env.PORT) || 3001;
await app.listen(port);
console.log(`NestJS API listening on http://localhost:${port}/api/health`);
