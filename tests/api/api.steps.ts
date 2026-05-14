import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import ApiService, { ApiResult } from './api.service';

/**
 * API step definitions for user retrieval scenarios.
 */
const apiService = new ApiService();
let currentUserId: number;
let apiResponse: ApiResult;

/**
 * Supports both direct (`{ id }`) and nested (`{ data: { id } }`) payloads
 * so assertions stay provider-agnostic.
 */
const extractUserId = (payload: unknown): number | undefined => {
    if (typeof payload !== 'object' || payload === null) {
        return undefined;
    }

    const directId = (payload as { id?: unknown }).id;
    if (typeof directId === 'number') {
        return directId;
    }

    const nestedId = (payload as { data?: { id?: unknown } }).data?.id;
    return typeof nestedId === 'number' ? nestedId : undefined;
};

/**
 * Scenario setup and execution steps.
 */
Given(/^I want to fetch details for user (\d+)$/, (userId: number) => {
    currentUserId = Number(userId);
});

When(/^I send a GET request for the user$/, async () => {
    apiResponse = await apiService.getUser(currentUserId);
});

/**
 * API response assertion steps.
 */
Then(/^I should receive a (\d+) OK status$/, (expectedStatus: number) => {
    expect(apiResponse.status).toEqual(Number(expectedStatus));
});

Then(/^the response should contain the user details for user (\d+)$/, (expectedId: number) => {
    expect(extractUserId(apiResponse.data)).toEqual(Number(expectedId));
});

Then(/^I should receive a (\d+) Not Found status$/, (expectedStatus: number) => {
    expect(apiResponse.status).toEqual(Number(expectedStatus));
});