import { z } from 'zod';

export const SchemaDefinition = z.record(z.any());
export type SchemaDefinition = z.infer<typeof SchemaDefinition>;

export const MockResponseSchema = z.object({
    name: z.string(),
    schema: SchemaDefinition,
    data: z.array(z.any()),
});

export type MockResponse = z.infer<typeof MockResponseSchema>;

export interface AIProvider {
    generate(description: string): Promise<MockResponse>;
}
