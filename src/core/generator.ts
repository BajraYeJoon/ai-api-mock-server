import { getAIProvider } from './ai';
import { MockResponse } from './types';

export class MockGenerator {
    async generate(description: string): Promise<MockResponse> {
        const provider = getAIProvider();
        return provider.generate(description);
    }
}

export const generator = new MockGenerator();
