import {test, expect} from '@playwright/test';

test('GET /store/products returns a list of products', async ({ request }) => {
    const response = await request.get('/store/products');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.products.length).toBeGreaterThan(0);
});

test('GET /store/products respects the limit parameter', async ({ request }) => {
    const response = await request.get('/store/products', {
        params: { limit: 2 }
    })

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.products.length).toBe(2);

});
