import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage, AIMessage, tool, createAgent } from "langchain";
import * as z from "zod";
import { searchInternet } from "./internet.service.js";

const MODEL_CANDIDATES = [
    ...new Set([
        process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
        "gemini-flash-lite-latest",
        "gemini-3-flash-preview",
    ]),
];

function createGeminiModel(modelName) {
    return new ChatGoogleGenerativeAI({
        model: modelName,
        apiKey: process.env.GEMINI_API_KEY,
        maxRetries: 1,
    });
}

function extractMessageText(message) {
    if (!message) return "";
    if (typeof message.text === "string" && message.text.trim()) {
        return message.text;
    }
    if (typeof message.content === "string") {
        return message.content;
    }
    if (Array.isArray(message.content)) {
        return message.content
            .filter((part) => typeof part === "string" || part?.type === "text")
            .map((part) => (typeof part === "string" ? part : part.text || ""))
            .join("");
    }
    return String(message.content ?? "");
}

const searchInternetTool = tool(
    searchInternet,
    {
        name: "searchInternet",
        description: "Use this tool to get the latest information from the internet.",
        schema: z.object({
            query: z.string().describe("The search query to look up on the internet.")
        })
    }
);

async function invokeWithFallback(runWithModel) {
    let lastError;
    for (const modelName of MODEL_CANDIDATES) {
        try {
            const model = createGeminiModel(modelName);
            return await runWithModel(model);
        } catch (error) {
            lastError = error;
            console.warn(`Gemini model "${modelName}" failed:`, error.message);
        }
    }
    throw lastError;
}

export async function generateResponse(messages) {
    const formattedMessages = messages
        .map((msg) => {
            if (msg.role === "user") {
                return new HumanMessage(msg.content);
            }
            if (msg.role === "ai") {
                return new AIMessage(msg.content);
            }
            return null;
        })
        .filter(Boolean);

    return invokeWithFallback(async (model) => {
        const agent = createAgent({
            model,
            tools: [ searchInternetTool ],
        });

        const response = await agent.invoke({
            messages: [
                new SystemMessage(`
                    You are a helpful and precise assistant for answering questions.
                    Current Date and Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                    
                    CRITICAL INSTRUCTIONS:
                    1. If the user asks for the current date or time, provide it using the Current Date and Time provided above.
                    2. For any question related to current events, latest news, sports schedules, or recent information, you MUST use the "searchInternet" tool to get the latest information from the internet and then answer based on the search results.
                    3. Always formulate internet search queries based on the current date provided above.
                `),
                ...formattedMessages,
            ],
        });

        const finalMessage = response.messages[ response.messages.length - 1 ];
        return extractMessageText(finalMessage);
    });
}

export async function generateChatTitle(message) {
    return invokeWithFallback(async (model) => {
        const response = await model.invoke([
            new SystemMessage(`
                You are a helpful assistant that generates concise and descriptive titles for chat conversations.
                
                User will provide you with the first message of a chat conversation, and you will generate a title that captures the essence of the conversation in 2-4 words. The title should be clear, relevant, and engaging, giving users a quick understanding of the chat's topic.    
            `),
            new HumanMessage(`
                Generate a title for a chat conversation based on the following first message:
                "${message}"
            `),
        ]);

        return extractMessageText(response).trim() || "New Chat";
    });
}

