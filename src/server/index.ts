import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { registry } from '../utils/registry';
import generateRoute from './routes/generate';
import mockRoute from './routes/mock';
import * as dotenv from 'dotenv';

dotenv.config();

const app = new Hono();

app.use('*', logger());
app.use('*', cors());

// Routes
app.route('/generate', generateRoute);
app.route('/mock', mockRoute);

app.get('/endpoints', (c) => {
    return c.json(registry.list());
});

app.get('/', (c) => {
    return c.json({
        message: 'AI Mock API Generator is running',
        usage: {
            generate: 'POST /generate { description: "..." }',
            list: 'GET /endpoints',
        },
    });
});

const port = 3000;
console.log(`Server is running on port ${port}`);

serve({
    fetch: app.fetch,
    port,
});
