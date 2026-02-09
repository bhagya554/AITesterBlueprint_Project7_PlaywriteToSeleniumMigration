import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { Logger } from './Logger';

export interface ApiContext {
    baseUrl: string;
    headers?: Record<string, string>;
    timeout?: number;
}

export interface ApiResponse<T = any> {
    status: number;
    data: T;
    headers: Record<string, any>;
}

/**
 * Helper class for making HTTP requests
 */
export class ApiHelper {
    private client: AxiosInstance;
    private logger: Logger;

    constructor(context: ApiContext) {
        this.logger = Logger.create('ApiHelper');

        this.client = axios.create({
            baseURL: context.baseUrl,
            headers: context.headers || {},
            timeout: context.timeout || 30000,
        });

        this.logger.info(`API client initialized with base URL: ${context.baseUrl}`);
    }

    /**
     * Make a GET request
     */
    async get<T = any>(
        endpoint: string,
        config?: Record<string, any>
    ): Promise<ApiResponse<T>> {
        this.logger.step(1, `GET ${endpoint}`);
        try {
            const response = await this.client.get<T>(endpoint, config);
            this.logger.info(`✓ GET ${endpoint} - Status: ${response.status}`);
            return this.formatResponse(response);
        } catch (error) {
            this.handleError(error, 'GET', endpoint);
            throw error;
        }
    }

    /**
     * Make a POST request
     */
    async post<T = any>(
        endpoint: string,
        data?: any,
        config?: Record<string, any>
    ): Promise<ApiResponse<T>> {
        this.logger.step(1, `POST ${endpoint}`);
        try {
            const response = await this.client.post<T>(endpoint, data, config);
            this.logger.info(`✓ POST ${endpoint} - Status: ${response.status}`);
            return this.formatResponse(response);
        } catch (error) {
            this.handleError(error, 'POST', endpoint);
            throw error;
        }
    }

    /**
     * Make a PUT request
     */
    async put<T = any>(
        endpoint: string,
        data?: any,
        config?: Record<string, any>
    ): Promise<ApiResponse<T>> {
        this.logger.step(1, `PUT ${endpoint}`);
        try {
            const response = await this.client.put<T>(endpoint, data, config);
            this.logger.info(`✓ PUT ${endpoint} - Status: ${response.status}`);
            return this.formatResponse(response);
        } catch (error) {
            this.handleError(error, 'PUT', endpoint);
            throw error;
        }
    }

    /**
     * Make a DELETE request
     */
    async delete<T = any>(
        endpoint: string,
        config?: Record<string, any>
    ): Promise<ApiResponse<T>> {
        this.logger.step(1, `DELETE ${endpoint}`);
        try {
            const response = await this.client.delete<T>(endpoint, config);
            this.logger.info(`✓ DELETE ${endpoint} - Status: ${response.status}`);
            return this.formatResponse(response);
        } catch (error) {
            this.handleError(error, 'DELETE', endpoint);
            throw error;
        }
    }

    /**
     * Make a PATCH request
     */
    async patch<T = any>(
        endpoint: string,
        data?: any,
        config?: Record<string, any>
    ): Promise<ApiResponse<T>> {
        this.logger.step(1, `PATCH ${endpoint}`);
        try {
            const response = await this.client.patch<T>(endpoint, data, config);
            this.logger.info(`✓ PATCH ${endpoint} - Status: ${response.status}`);
            return this.formatResponse(response);
        } catch (error) {
            this.handleError(error, 'PATCH', endpoint);
            throw error;
        }
    }

    /**
     * Set authorization header
     */
    setAuthToken(token: string): void {
        this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        this.logger.debug('Authorization token set');
    }

    /**
     * Set custom header
     */
    setHeader(name: string, value: string): void {
        this.client.defaults.headers.common[name] = value;
        this.logger.debug(`Header set: ${name}`);
    }

    /**
     * Clear authorization
     */
    clearAuth(): void {
        delete this.client.defaults.headers.common['Authorization'];
        this.logger.debug('Authorization header cleared');
    }

    /**
     * Format API response
     */
    private formatResponse<T>(response: AxiosResponse<T>): ApiResponse<T> {
        return {
            status: response.status,
            data: response.data,
            headers: response.headers,
        };
    }

    /**
     * Handle API errors
     */
    private handleError(error: any, method: string, endpoint: string): void {
        if (error.response) {
            this.logger.error(
                `✗ ${method} ${endpoint} - Status: ${error.response.status}`
            );
            this.logger.error(`Response: ${JSON.stringify(error.response.data)}`);
        } else if (error.request) {
            this.logger.error(`✗ ${method} ${endpoint} - No response received`);
        } else {
            this.logger.error(`✗ ${method} ${endpoint} - ${error.message}`);
        }
    }
}
