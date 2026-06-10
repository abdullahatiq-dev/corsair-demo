import 'dotenv/config';
import OpenAI from 'openai';
import { setDefaultOpenAIClient } from '@openai/agents';
import { OpenAIAgentsProvider } from '@corsair-dev/mcp';
import { Agent, run, tool } from '@openai/agents';
import { corsair } from './src/server/corsair.js';

// Use OpenRouter instead of OpenAI
const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: process.env.OPENROUTER_BASE_URL,
});

setDefaultOpenAIClient(client);

async function main() {
    const provider = new OpenAIAgentsProvider();

    const tools = provider.build({
        corsair,
        tool,
    });

    // Fix current Corsair schema bug
    for (const t of tools) {
        if (
            t.parameters &&
            Object.keys(t.parameters).length === 1 &&
            t.parameters.$schema
        ) {
            t.parameters = {
                type: "object",
                properties: {},
                additionalProperties: false,
            };
        }
    }

    const agent = new Agent({
        name: "corsair-agent",

        // OpenRouter free models
        model: "deepseek/deepseek-r1",

        instructions: `
You have access to Corsair tools.

1. Use list_operations to discover APIs.
2. Use get_schema to inspect parameters.
3. Use run_script to execute operations.
`,

        tools,
         modelSettings: {
        maxTokens: 4000
    }
    });

    const result = await run(
        agent,
        "Use Corsair. List down all the operations of corsair."
    );

    console.log(result.finalOutput);
}

main().catch(console.error);