/**
 * Utility function to convert database/API errors into user-friendly messages
 * This prevents information leakage by hiding internal error details from users
 */

interface DatabaseError {
  code?: string;
  message?: string;
  details?: string;
  hint?: string;
}

/**
 * Maps technical error codes and messages to user-friendly descriptions
 * Never expose constraint names, column names, table names, or policy details
 */
export function getUserFriendlyError(error: DatabaseError | Error | unknown): string {
  // Handle null/undefined errors
  if (!error) {
    return "An unexpected error occurred. Please try again.";
  }

  // Extract error properties safely
  const errorObj = error as DatabaseError;
  const code = errorObj.code || "";
  const message = (errorObj.message || "").toLowerCase();

  // PostgreSQL error codes - map to user-friendly messages
  // Reference: https://www.postgresql.org/docs/current/errcodes-appendix.html
  
  // Unique constraint violation
  if (code === "23505") {
    return "A record with this information already exists.";
  }

  // Foreign key violation
  if (code === "23503") {
    return "Cannot complete this operation because it references related records.";
  }

  // Not null violation
  if (code === "23502") {
    return "Please fill in all required fields.";
  }

  // Check constraint violation
  if (code === "23514") {
    return "The provided data does not meet the required format.";
  }

  // String data too long
  if (code === "22001") {
    return "One or more fields exceed the maximum allowed length.";
  }

  // Invalid text representation (e.g., invalid UUID)
  if (code === "22P02") {
    return "Invalid data format provided.";
  }

  // Permission denied / RLS policy violations
  if (
    code === "42501" ||
    message.includes("rls") ||
    message.includes("policy") ||
    message.includes("permission") ||
    message.includes("not authorized") ||
    message.includes("access denied")
  ) {
    return "You do not have permission to perform this action.";
  }

  // Row not found
  if (code === "PGRST116" || message.includes("no rows")) {
    return "The requested record was not found.";
  }

  // Rate limiting
  if (message.includes("rate limit") || message.includes("too many requests")) {
    return "Too many requests. Please wait a moment and try again.";
  }

  // Network/Connection errors
  if (
    message.includes("network") ||
    message.includes("connection") ||
    message.includes("timeout") ||
    message.includes("failed to fetch")
  ) {
    return "Connection error. Please check your internet and try again.";
  }

  // Authentication errors
  if (
    message.includes("not authenticated") ||
    message.includes("jwt") ||
    message.includes("token")
  ) {
    return "Your session has expired. Please sign in again.";
  }

  // Storage errors
  if (message.includes("storage") || message.includes("upload") || message.includes("file")) {
    return "There was an issue with the file operation. Please try again.";
  }

  // Default fallback - never expose the actual error message
  return "An error occurred. Please try again or contact support if the problem persists.";
}

/**
 * Logs the full error details for debugging purposes
 * This should be used alongside getUserFriendlyError
 */
export function logErrorForDebugging(context: string, error: unknown): void {
  // Keep console.error for development debugging - this is acceptable
  // as it only shows in browser dev tools, not to end users
  console.error(`[${context}]`, error);
}
