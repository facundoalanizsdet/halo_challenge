import axios from 'axios';

/**
 * Standardized API response contract consumed by step definitions.
 */
export interface ApiResult {
    status: number;
    data: unknown;
}

/**
 * Service layer for user endpoint calls used in API BDD scenarios.
 */
export default class ApiService {
    private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

    /**
     * Fetches a user and normalizes both success and HTTP-error responses
     * into a single deterministic shape for step assertions.
     */
    public async getUser(userId: number): Promise<ApiResult> {
        try {
            const response = await axios.get(`${this.baseUrl}/users/${userId}`);
            return {
                status: response.status,
                data: response.data
            };
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                return {
                    status: error.response.status,
                    data: error.response.data
                };
            }
            // Non-HTTP failures should surface immediately to avoid silent masking.
            throw error;
        }
    }
}