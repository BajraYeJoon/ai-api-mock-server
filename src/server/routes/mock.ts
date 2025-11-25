import { Hono } from 'hono';
import { registry } from '../../utils/registry';

const app = new Hono();

app.get('/:name', (c) => {
    const name = c.req.param('name');
    const endpoint = registry.get(name);

    if (!endpoint) {
        return c.json({ error: 'Endpoint not found' }, 404);
    }

    return c.json(endpoint.data.data);
});

export default app;
