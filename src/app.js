import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import adoptionsRouter from "./routes/adoptions.router.js";
import sessionsRouter from "./routes/sessions.router.js";

import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "AdoptMe API",
      version: "1.0.0",
      description: "Documentación de la API del proyecto AdoptMe",
    },
  },
  apis: [`${__dirname}/../docs/*.yaml`],
};

const swaggerSpecs = swaggerJSDoc(swaggerOptions);

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Swagger UI
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Routes
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/adoptions", adoptionsRouter);
app.use("/api/sessions", sessionsRouter);

// Mongo + Server
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 8080;
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Mongo connected");
      app.listen(PORT, () => console.log(`Listening on ${PORT}`));
    })
    .catch((err) => console.error("Mongo error", err));
}

export default app;







