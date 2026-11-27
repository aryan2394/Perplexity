import { tavily as Tavily } from "@tavily/core"

const tavily = Tavily({
    apiKey: process.env.TAVILY_API_KEY,
})


export const searchInternet = async ({ query }) => {
    try {
        const results = await tavily.search(query, {
            maxResults: 5,
        })

        return JSON.stringify(results)
    } catch (error) {
        console.error("Tavily search failed:", error.message)
        return JSON.stringify({ error: "Search temporarily unavailable", results: [] })
    }
}