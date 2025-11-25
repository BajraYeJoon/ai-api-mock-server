import { MockResponse } from '../core/types';

interface RegisteredEndpoint {
    path: string;
    generatedAt: string;
    data: MockResponse;
}

class EndpointRegistry {
    private endpoints: Map<string, RegisteredEndpoint> = new Map();

    register(response: MockResponse) {
        const path = `/mock/${response.name}`;
        this.endpoints.set(response.name, {
            path,
            generatedAt: new Date().toISOString(),
            data: response,
        });
        return path;
    }

    get(name: string) {
        return this.endpoints.get(name);
    }

    list() {
        return Array.from(this.endpoints.values()).map((e) => ({
            path: e.path,
            generatedAt: e.generatedAt,
        }));
    }
}

export const registry = new EndpointRegistry();
