// types/ai.ts - TypeScript interfaces for AI-related data structures
// This file defines all types used throughout the application
// Having centralized types ensures consistency and enables IntelliSense

// =============================================================================
// AI RESPONSE TYPES
// =============================================================================

/**
 * Represents the structured output from AI test case generation
 * Each section contains an array of test case strings
 * This interface ensures type safety when parsing AI responses
 */
export interface AITestCaseResponse {
  // Array of positive test cases - tests that verify expected behavior works
  positiveTestCases: string[];
  
  // Array of negative test cases - tests that verify error handling
  negativeTestCases: string[];
  
  // Array of edge cases - tests for boundary conditions and unusual inputs
  edgeCases: string[];
  
  // Cypress test code outline as a single string (formatted code block)
  cypressOutline: string;
}

/**
 * Raw response structure from Groq API
 * Follows OpenAI-compatible format that Groq uses
 */
export interface GroqAPIResponse {
  // Unique identifier for this completion
  id: string;
  
  // Type of object returned (always "chat.completion" for chat)
  object: string;
  
  // Unix timestamp when response was created
  created: number;
  
  // Model used for generation
  model: string;
  
  // Array of completion choices (usually just one)
  choices: GroqChoice[];
  
  // Token usage statistics for monitoring API consumption
  usage: GroqUsage;
}

/**
 * Individual choice from Groq API response
 * Contains the actual generated message
 */
export interface GroqChoice {
  // Index of this choice (0 for first/only choice)
  index: number;
  
  // The generated message content
  message: GroqMessage;
  
  // Reason generation stopped (e.g., "stop", "length")
  finish_reason: string;
}

/**
 * Message structure in Groq API
 * Represents a single message in the conversation
 */
export interface GroqMessage {
  // Role of message sender: "system", "user", or "assistant"
  role: 'system' | 'user' | 'assistant';
  
  // Actual text content of the message
  content: string;
}

/**
 * Token usage statistics from Groq API
 * Useful for tracking API consumption
 */
export interface GroqUsage {
  // Number of tokens in the prompt
  prompt_tokens: number;
  
  // Number of tokens in the completion
  completion_tokens: number;
  
  // Total tokens used (prompt + completion)
  total_tokens: number;
}

// =============================================================================
// APPLICATION STATE TYPES
// =============================================================================

/**
 * Represents a saved generation in history
 * Used for localStorage persistence
 */
export interface HistoryItem {
  // Unique identifier for this history entry (timestamp-based)
  id: string;
  
  // Original feature description entered by user
  featureDescription: string;
  
  // Generated test case response
  response: AITestCaseResponse;
  
  // When this generation was created
  timestamp: Date;
}

/**
 * Form values from the feature input form
 * Used with Ant Design Form component
 */
export interface FeatureFormValues {
  // The feature description text entered by user
  featureDescription: string;
}

// =============================================================================
// ERROR TYPES
// =============================================================================

/**
 * Custom error type for AI service errors
 * Provides structured error information for UI display
 */
export interface AIServiceError {
  // Error message to display to user
  message: string;
  
  // HTTP status code if applicable
  statusCode?: number;
  
  // Whether error is retryable (e.g., rate limit vs invalid key)
  isRetryable: boolean;
}

// =============================================================================
// COMPONENT PROP TYPES
// =============================================================================

/**
 * Props for the OutputTabs component
 * Receives parsed AI response for display
 */
export interface OutputTabsProps {
  // The generated test cases to display
  response: AITestCaseResponse | null;
}

/**
 * Props for the FeatureForm component
 * Handles form submission and loading state
 */
export interface FeatureFormProps {
  // Callback when form is submitted with valid input
  onSubmit: (values: FeatureFormValues) => Promise<void>;
  
  // Whether AI generation is in progress
  isLoading: boolean;

  // Error message to display
  error: string | null;

  // Callback to close the error alert
  onClose: () => void;
}

/**
 * Props for the HistoryDrawer component
 * Manages history display and selection
 */
export interface HistoryDrawerProps {
  // Whether drawer is currently visible
  isOpen: boolean;
  
  // Callback to close the drawer
  onClose: () => void;
  
  // Array of saved history items
  history: HistoryItem[];
  
  // Callback when user selects a history item to view
  onSelectItem: (item: HistoryItem) => void;
  
  // Callback when user deletes a history item
  onDeleteItem: (id: string) => void;
  
  // Callback to clear all history
  onClearHistory: () => void;
}

/**
 * Props for the Loader component
 * Provides loading feedback during AI generation
 */
export interface LoaderProps {
  // Whether loader should be visible
  isLoading: boolean;
  
  // Optional message to display while loading
  message?: string;
}
