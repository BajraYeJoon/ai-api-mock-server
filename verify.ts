import { strict as assert } from 'assert';

async function verify() {
    const baseUrl = 'http://localhost:3000';
    console.log('Starting verification...');

    // 1. Check if server is running
    try {
        const res = await fetch(baseUrl);
        const data = await res.json();
        console.log('Server is running:', data);
        assert.equal(res.status, 200);
    } catch (e) {
        console.error('Server is not running or unreachable');
        process.exit(1);
    }

    // 2. Generate mock data
    console.log('Generating mock data...');
    const generateRes = await fetch(`${baseUrl}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: 'list of ecommerce orders' }),
    });

    const generateData = await generateRes.json();
    console.log('Generated:', generateData);
    assert.equal(generateRes.status, 200);
    assert.ok(generateData.route);
    assert.ok(generateData.data.length > 0);

    // 3. Fetch generated endpoint
    console.log(`Fetching generated endpoint: ${generateData.route}...`);
    const mockRes = await fetch(`${baseUrl}${generateData.route}`);
    const mockData = await mockRes.json();
    console.log('Mock data received:', mockData);
    assert.equal(mockRes.status, 200);
    assert.ok(Array.isArray(mockData));
    assert.equal(mockData.length, generateData.data.length);

    // 4. List endpoints
    console.log('Listing endpoints...');
    const listRes = await fetch(`${baseUrl}/endpoints`);
    const listData = await listRes.json();
    console.log('Endpoints list:', listData);
    assert.equal(listRes.status, 200);
    assert.ok(listData.some((e: any) => e.path === generateData.route));

    console.log('Verification successful!');
}

verify().catch(console.error);
