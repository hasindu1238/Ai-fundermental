import OpenAI from "openai"
import { Content } from "openai/resources/skills.mjs"

const openai = new OpenAI({
    dangerouslyAllowBrowser: true
})

const messages = [
    {
        role: 'system',
        content: ''
    },
    {
        role: 'user',
        content: ''
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-4',
    message: messages 
})
