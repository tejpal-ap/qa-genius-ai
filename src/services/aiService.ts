// services/aiService.ts - Handles all communication with Groq AI API
// This service encapsulates API calls and response parsing
// Keeping API logic separate makes it easier to test and modify

import type {
  AITestCaseResponse,
  GroqAPIResponse,
  AIServiceError,
} from '../types/ai';
import { buildUserPrompt, getSystemPrompt } from '../utils/promptBuilder';

// =============================================================================
// CONFIGURATION CONSTANTS
// =============================================================================

// Groq API endpoint - OpenAI-compatible chat completions endpoint
// Groq provides fast inference for open-source LLMs
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Model to use for generation
// llama-3.1-8b-instant is fast, capable, and included in free tier
// This is the recommended replacement for the deprecated llama3-8b-8192
const MODEL_ID = 'llama-3.1-8b-instant';

// Maximum tokens for the response
// Higher values allow longer responses but cost more
// 4096 is sufficient for comprehensive test cases
const MAX_TOKENS = 4096;

// Temperature controls randomness (0 = deterministic, 1 = creative)
// 0.3 gives consistent but not rigid outputs - good for test cases
const TEMPERATURE = 0.3;

// =============================================================================
// API KEY MANAGEMENT
// =============================================================================

/**
 * Retrieves the Groq API key from environment variables
 * Vite exposes env vars with VITE_ prefix via import.meta.env
 * 
 * @returns API key string or undefined if not set
 * 
 * Security note:
 * - Never hardcode API keys in source code
 * - Keys in client-side code are visible to users
 * - For production, consider using a backend proxy
 */
function getApiKey(): string | undefined {
  // Access environment variable set in .env file
  // import.meta.env is Vite's way of exposing env vars
  return import.meta.env.VITE_GROQ_API_KEY;
}

/**
 * Validates that API key is configured
 * 
 * @throws AIServiceError if API key is missing
 */
function validateApiKey(): void {
  const apiKey = getApiKey();
  
  // Check if key exists and isn't the placeholder value
  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    throw {
      message: 'Groq API key is not configured. Please add your API key to the .env file.',
      isRetryable: false,
    } as AIServiceError;
  }
}

// =============================================================================
// RESPONSE PARSING
// =============================================================================

/**
 * Parses the raw AI response text into structured sections
 * Uses regex and string manipulation to extract each section
 * 
 * @param responseText - Raw text from AI response
 * @returns Structured AITestCaseResponse object
 * 
 * Why parse manually:
 * - AI responses can vary in exact formatting
 * - Manual parsing allows flexible matching
 * - Provides fallbacks for unexpected formats
 */
function parseAIResponse(responseText: string): AITestCaseResponse {
  // Initialize empty result object
  // Each array will hold parsed test cases
  const result: AITestCaseResponse = {
    positiveTestCases: [],
    negativeTestCases: [],
    edgeCases: [],
    cypressOutline: '',
  };

  // Split response into lines for processing
  const lines = responseText.split('\n');
  
  // Track which section we're currently parsing
  // Sections are identified by headers in the AI response
  let currentSection: 'positive' | 'negative' | 'edge' | 'cypress' | null = null;
  
  // Buffer to collect Cypress code lines
  let cypressBuffer: string[] = [];
  
  // Flag to track if we're inside a code block
  let inCodeBlock = false;

  // Process each line of the response
  for (const line of lines) {
    // Trim whitespace for consistent matching
    const trimmedLine = line.trim();
    
    // Skip empty lines
    if (!trimmedLine) continue;

    // Detect section headers (case-insensitive matching)
    // These headers correspond to our prompt structure
    if (trimmedLine.toLowerCase().includes('positive test cases') ||
        trimmedLine.match(/^1\.\s*positive/i)) {
      currentSection = 'positive';
      continue;
    }
    
    if (trimmedLine.toLowerCase().includes('negative test cases') ||
        trimmedLine.match(/^2\.\s*negative/i)) {
      currentSection = 'negative';
      continue;
    }
    
    if (trimmedLine.toLowerCase().includes('edge cases') ||
        trimmedLine.match(/^3\.\s*edge/i)) {
      currentSection = 'edge';
      continue;
    }
    
    if (trimmedLine.toLowerCase().includes('cypress') ||
        trimmedLine.match(/^4\.\s*cypress/i)) {
      currentSection = 'cypress';
      continue;
    }

    // Handle code block markers for Cypress section
    if (trimmedLine.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      // Don't include the backticks in the output
      continue;
    }

    // Process line based on current section
    if (currentSection === 'positive' && !inCodeBlock) {
      // Extract bullet point content
      const bulletContent = extractBulletContent(trimmedLine);
      if (bulletContent) {
        result.positiveTestCases.push(bulletContent);
      }
    } else if (currentSection === 'negative' && !inCodeBlock) {
      const bulletContent = extractBulletContent(trimmedLine);
      if (bulletContent) {
        result.negativeTestCases.push(bulletContent);
      }
    } else if (currentSection === 'edge' && !inCodeBlock) {
      const bulletContent = extractBulletContent(trimmedLine);
      if (bulletContent) {
        result.edgeCases.push(bulletContent);
      }
    } else if (currentSection === 'cypress') {
      // Collect all Cypress code lines
      cypressBuffer.push(line);
    }
  }

  // Join Cypress buffer into single string
  // Preserve original formatting for code
  result.cypressOutline = cypressBuffer.join('\n').trim();

  return result;
}

/**
 * Extracts content from bullet point lines
 * Handles various bullet formats: •, -, *, numbers
 * 
 * @param line - A line of text that may contain a bullet point
 * @returns Extracted content or null if not a bullet
 */
function extractBulletContent(line: string): string | null {
  // Regex matches common bullet formats:
  // • Bullet content
  // - Dash content
  // * Asterisk content
  // 1. Numbered content
  // 1) Numbered content
  const bulletPattern = /^[•\-\*]|^\d+[\.\)]/;
  
  if (bulletPattern.test(line)) {
    // Remove the bullet character and trim
    return line.replace(bulletPattern, '').trim();
  }
  
  // Return the line if it looks like content (has enough length)
  // This catches cases where AI doesn't use bullet formatting
  if (line.length > 20 && !line.includes(':')) {
    return line;
  }
  
  return null;
}

// =============================================================================
// MAIN API FUNCTION
// =============================================================================

/**
 * Generates test cases from a feature description using Groq API
 * This is the main function exported from this service
 * 
 * @param featureDescription - User's feature description text
 * @returns Promise resolving to parsed test case response
 * @throws AIServiceError on any failure
 * 
 * Flow:
 * 1. Validate API key exists
 * 2. Build prompt from template
 * 3. Call Groq API
 * 4. Parse and return response
 */
export async function generateTestCases(
  featureDescription: string
): Promise<AITestCaseResponse> {
  // Step 1: Ensure API key is configured
  validateApiKey();

  // Step 2: Build the prompts using our utility
  const systemPrompt = getSystemPrompt();
  const userPrompt = buildUserPrompt(featureDescription);

  // Step 3: Prepare the API request
  // Following OpenAI-compatible format that Groq uses
  const requestBody = {
    model: MODEL_ID,
    messages: [
      // System message sets the AI's role/behavior
      { role: 'system', content: systemPrompt },
      // User message contains the actual request
      { role: 'user', content: userPrompt },
    ],
    max_tokens: MAX_TOKENS,
    temperature: TEMPERATURE,
  };

  try {
    // Step 4: Make the API call
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        // Authorization header with Bearer token (API key)
        'Authorization': `Bearer ${getApiKey()}`,
        // Content type for JSON body
        'Content-Type': 'application/json',
      },
      // Convert request body to JSON string
      body: JSON.stringify(requestBody),
    });

    // Step 5: Handle HTTP errors
    if (!response.ok) {
      // Extract error details from response
      const errorData = await response.json().catch(() => ({}));
      
      // Determine if error is retryable based on status code
      const isRetryable = response.status === 429 || response.status >= 500;
      
      // Create appropriate error message
      let message = 'Failed to generate test cases. ';
      
      if (response.status === 401) {
        message = 'Invalid API key. Please check your Groq API key.';
      } else if (response.status === 429) {
        message = 'Rate limit exceeded. Please wait a moment and try again.';
      } else if (response.status >= 500) {
        message = 'Groq API is temporarily unavailable. Please try again later.';
      } else {
        message += errorData.error?.message || `Status: ${response.status}`;
      }
      
      throw {
        message,
        statusCode: response.status,
        isRetryable,
      } as AIServiceError;
    }

    // Step 6: Parse successful response
    const data: GroqAPIResponse = await response.json();

    // Step 7: Extract the generated content
    // Access the first choice's message content
    const generatedContent = data.choices[0]?.message?.content;

    // Validate we got content
    if (!generatedContent) {
      throw {
        message: 'No content was generated. Please try again.',
        isRetryable: true,
      } as AIServiceError;
    }

    // Step 8: Parse the response into structured format
    const parsedResponse = parseAIResponse(generatedContent);

    // Step 9: Validate parsed response has content
    if (
      parsedResponse.positiveTestCases.length === 0 &&
      parsedResponse.negativeTestCases.length === 0 &&
      parsedResponse.edgeCases.length === 0 &&
      !parsedResponse.cypressOutline
    ) {
      throw {
        message: 'Could not parse the AI response. Please try again.',
        isRetryable: true,
      } as AIServiceError;
    }

    // Return the structured response
    return parsedResponse;

  } catch (error) {
    // Re-throw if it's already our error format
    if ((error as AIServiceError).message) {
      throw error;
    }

    // Handle network errors
    throw {
      message: 'Network error. Please check your connection and try again.',
      isRetryable: true,
    } as AIServiceError;
  }
}
