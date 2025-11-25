import { Hono } from 'hono';
import { generator } from '../../core/generator';
import { registry } from '../../utils/registry';

const app = new Hono();

app.post('/', async (c) => {
    try {
        const body = await c.req.json();
        const description = body.description;

        if (!description) {
            return c.json({ error: 'Description is required' }, 400);
        }

        const result = await generator.generate(description);
        const route = registry.register(result);

        return c.json({
            route,
            schema: result.schema,
            data: result.data,
        });
    } catch (error) {
        console.error('Generation error:', error);
        return c.json({ error: 'Failed to generate mock data' }, 500);
    }
});

export default app;
