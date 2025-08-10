import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from 'zod'
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
    name: 'Weather Data Fetcher',
    version: '1.0.0'
})

async function getWeatherByCity(city = '') {
    if (city.toLowerCase() === 'faridabad') {
        return { temp: '30C', forecast: "Chances of high rain" }
    }
    if (city.toLowerCase() === 'delhi') {
        return { temp: '40C', forecast: "Chances of rain" }
    }
    return { temp: null, error: "Unable to get the data" }
}

server.tool('getWeatherDataByCityName', {
    city: z.string()
}, async (args) => {
    const { city } = args;
    return {
        content: [{ type: "text", text: JSON.stringify(await getWeatherByCity(city)) }]
    }
})

async function init() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

init()

