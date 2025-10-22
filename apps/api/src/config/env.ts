import { config as loadEnv } from 'dotenv'
import { z } from 'zod'

loadEnv()

const EnvSchema = z.object({
  PORT: z.coerce.number().default(8787),
  ENABLE_RAG: z
    .string()
    .optional()
    .transform((value) => (value ? value.toLowerCase() === 'true' : false)),
  SAMPLE_REPORT_PATH: z.string().optional()
})

const envResult = EnvSchema.safeParse(process.env)

if (!envResult.success) {
  console.error('Environment configuration invalid', envResult.error.flatten().fieldErrors)
  process.exit(1)
}

export const env = {
  port: envResult.data.PORT,
  enableRag: envResult.data.ENABLE_RAG,
  sampleReportPath: envResult.data.SAMPLE_REPORT_PATH
}
