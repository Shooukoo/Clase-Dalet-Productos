/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import "dotenv/config";
import * as joi from "joi";

interface EnvVars {
  PORT: number;
}

// TODO: Validar mediante un esquema
const envSchema = joi
  .object({
    PORT: joi.number().required(),
  })
  .unknown(true);

const { error, value } = envSchema.validate(process.env);

const envVars: EnvVars = value;

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export const envs = {
  port: envVars.PORT,
};
