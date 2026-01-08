import { getMockResponse } from './mockChatService';

// Get API endpoint from environment variable or use default
const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT || 'https://n8n.devorise.com/webhook/ayass';
const USE_OFFLINE_MODE = import.meta.env.VITE_OFFLINE_MODE === 'true';

interface ChatResponse {
    response: string;
    isOffline: boolean;
}

/**
 * Send message to chat service (API or mock)
 * Automatically falls back to offline mode if API is unavailable
 */
export const sendChatMessage = async (sessionId: string, message: string): Promise<ChatResponse> => {
    // If offline mode is explicitly enabled, use mock service
    if (USE_OFFLINE_MODE) {
        const response = await getMockResponse(message);
        return { response, isOffline: true };
    }

    // Try to use the real API first
    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                Name: sessionId,
                message: message,
            }),
            // Increased timeout to allow AI agent more time to process
            signal: AbortSignal.timeout(20000), // 20 second timeout
        });

        if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
        }

        // Get the response text first
        const responseText = await response.text();

        // If response is empty, throw error
        if (!responseText || responseText.trim() === '') {
            throw new Error('Empty response from API');
        }

        // Try to parse as JSON
        let apiResponse: string;
        try {
            const data = JSON.parse(responseText);

            // Handle n8n webhook format: [{"output": "message"}]
            if (Array.isArray(data) && data.length > 0 && data[0].output) {
                apiResponse = data[0].output;
            }
            // Handle other JSON formats
            else if (data.output) {
                apiResponse = data.output;
            }
            else if (data.response || data.message || data.text) {
                apiResponse = data.response || data.message || data.text;
            }
            else {
                apiResponse = responseText;
            }
        } catch (jsonError) {
            // If not JSON, use the text directly
            apiResponse = responseText;
        }

        console.log('API Response received:', apiResponse);
        return { response: apiResponse, isOffline: false };
    } catch (error) {
        console.warn('API unavailable, using offline mode:', error);

        // Fallback to mock service
        const response = await getMockResponse(message);
        return { response, isOffline: true };
    }
};

/**
 * Check if the API is available
 */
export const checkApiAvailability = async (): Promise<boolean> => {
    if (USE_OFFLINE_MODE) {
        return false;
    }

    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'HEAD',
            signal: AbortSignal.timeout(5000),
        });
        return response.ok;
    } catch {
        return false;
    }
};
