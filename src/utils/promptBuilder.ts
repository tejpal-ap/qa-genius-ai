// utils/promptBuilder.ts - Builds structured prompts for AI test case generation
// This module constructs the prompt that will be sent to the Groq API
// Well-crafted prompts are crucial for getting consistent, high-quality AI outputs

// =============================================================================
// PROMPT CONSTANTS
// =============================================================================

/**
 * System prompt that sets the AI's role and behavior
 * This establishes the context and expertise level of the AI
 * System prompts are processed first and influence all subsequent outputs
 */
const SYSTEM_PROMPT = `You are a senior QA engineer with 10+ years of experience in software testing.
You specialize in creating comprehensive test cases for web applications.
You are precise, thorough, and follow testing best practices.
You always format your responses consistently as requested.`;

/**
 * Template for the user prompt
 * Contains placeholders that will be replaced with actual feature descriptions
 * The structure ensures consistent output formatting from the AI
 */
const USER_PROMPT_TEMPLATE = `Generate comprehensive test cases for the following feature:

Feature Description:
{{FEATURE_DESCRIPTION}}

Please provide:

1. POSITIVE TEST CASES
List test cases that verify the expected behavior works correctly.
Format: Bullet points starting with "•"

2. NEGATIVE TEST CASES
List test cases that verify error handling and invalid inputs.
Format: Bullet points starting with "•"

3. EDGE CASES
List test cases for boundary conditions, unusual inputs, and corner cases.
Format: Bullet points starting with "•"

4. CYPRESS TEST OUTLINE
Provide a Cypress test code outline that covers the main scenarios.
Format: Code block with describe/it blocks and basic commands.

Rules:
- Use bullet points (•) for all test case lists
- Be specific and actionable
- Include expected results for each test case
- Cypress code should be syntactically correct
- No additional explanations outside the requested sections`;

// =============================================================================
// PROMPT BUILDER FUNCTIONS
// =============================================================================

/**
 * Builds the complete user prompt by inserting the feature description
 * into the template
 * 
 * @param featureDescription - The user's feature description text
 * @returns Complete formatted prompt string
 * 
 * Why we use template replacement:
 * - Keeps prompts consistent across all requests
 * - Makes it easy to modify the prompt template
 * - Separates prompt logic from feature input
 */
export function buildUserPrompt(featureDescription: string): string {
  // Replace the placeholder with actual feature description
  // trim() removes extra whitespace from user input
  return USER_PROMPT_TEMPLATE.replace(
    '{{FEATURE_DESCRIPTION}}',
    featureDescription.trim()
  );
}

/**
 * Returns the system prompt for the AI
 * Separated into a function for potential future customization
 * 
 * @returns The system prompt string
 */
export function getSystemPrompt(): string {
  // Return the constant system prompt
  // This could be enhanced to accept parameters for different use cases
  return SYSTEM_PROMPT;
}

/**
 * Validates that the feature description meets minimum requirements
 * 
 * @param featureDescription - User input to validate
 * @returns Object with validation result and optional error message
 * 
 * Why validate before API call:
 * - Saves API credits on obviously invalid inputs
 * - Provides immediate feedback to users
 * - Prevents wasted processing time
 */
export function validateFeatureDescription(
  featureDescription: string
): { isValid: boolean; errorMessage?: string } {
  // Check if description is provided
  if (!featureDescription || featureDescription.trim().length === 0) {
    return {
      isValid: false,
      errorMessage: 'Please enter a feature description.',
    };
  }

  // Check minimum length (10 characters for meaningful input)
  if (featureDescription.trim().length < 10) {
    return {
      isValid: false,
      errorMessage: 'Feature description is too short. Please provide more detail.',
    };
  }

  // Check maximum length (5000 characters to avoid token limits)
  if (featureDescription.length > 5000) {
    return {
      isValid: false,
      errorMessage: 'Feature description is too long. Please keep it under 5000 characters.',
    };
  }

  // All validations passed
  return { isValid: true };
}
