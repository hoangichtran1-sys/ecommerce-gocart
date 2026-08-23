import OpenAi from "openai"

export const openai = new OpenAi({
    apiKey: process.env.OPENAI_API_KEY,
    baseUrl: process.env.OPENAI_BASE_URL,
})