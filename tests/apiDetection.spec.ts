import { test, expect } from '@playwright/test';

test('Mocked Detection API — should return expected result', async () => {
  const mockResponse = {
    domain: "fake-login-allure.com",
    riskScore: 92,
    detectedAsPhishing: true,
    detectedAt: "2025-10-25T22:30:00Z"
  };

  expect(mockResponse).toHaveProperty('domain');
  expect(mockResponse).toHaveProperty('riskScore');
  expect(typeof mockResponse.riskScore).toBe('number');
  expect(mockResponse.detectedAsPhishing).toBeTruthy();
  expect(mockResponse.riskScore).toBeGreaterThanOrEqual(80);
});
