import OpenAI from 'openai';
import { AIProvider, MockResponse, MockResponseSchema } from './types';

export class MockAIProvider implements AIProvider {
    async generate(description: string): Promise<MockResponse> {
        console.log('Generating mock data for:', description);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (description.toLowerCase().includes('order')) {
            return {
                name: 'orders',
                schema: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string' },
                            total: { type: 'number' },
                            status: { type: 'string' },
                            createdAt: { type: 'string' },
                        },
                    },
                },
                data: [
                    { id: 'ord_1', total: 120.5, status: 'pending', createdAt: new Date().toISOString() },
                    { id: 'ord_2', total: 55.0, status: 'shipped', createdAt: new Date().toISOString() },
                    { id: 'ord_3', total: 999.99, status: 'delivered', createdAt: new Date().toISOString() },
                ],
            };
        }

        return {
            name: 'items',
            schema: {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'number' },
                        name: { type: 'string' },
                    },
                },
            },
            data: [
                { id: 1, name: 'Item 1' },
                { id: 2, name: 'Item 2' },
                { id: 3, name: 'Item 3' },
            ],
        };
    }
}

export class OpenAIProvider implements AIProvider {
    private client: OpenAI;

    constructor(apiKey: string) {
        this.client = new OpenAI({ apiKey });
    }

    async generate(description: string): Promise<MockResponse> {
        const prompt = `
You are an AI API mock generator.
Tasks:
- Understand the user's natural-language description of an API.
- Infer an appropriate JSON schema.
- Generate 5 to 20 sample items of mock data following the schema.
- Select a simple endpoint name (lowercase; plural if it represents a list).
- Ensure fields and values are realistic and consistent.

Description: "${description}"

Return JSON strictly in the following structure:
{
  "name": "endpoint_name",
  "schema": { ... },
  "data": [ ... ]
}
`;

        const completion = await this.client.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-4o-mini', // Cost-effective model
            response_format: { type: 'json_object' },
        });

        const content = completion.choices[0].message.content;
        if (!content) {
            throw new Error('No content received from AI');
        }

        try {
            const parsed = JSON.parse(content);
            return MockResponseSchema.parse(parsed);
        } catch (error) {
            console.error('Failed to parse AI response:', content);
            throw new Error('Invalid response format from AI');
        }
    }
}

export function getAIProvider(): AIProvider {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
        return new OpenAIProvider(apiKey);
    }
    console.warn('No OPENAI_API_KEY found. Using MockAIProvider.');
    return new MockAIProvider();
}
