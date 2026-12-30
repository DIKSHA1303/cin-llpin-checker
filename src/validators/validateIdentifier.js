import { validateCIN } from "./validateCIN.js";
import { validateLLPIN } from "./validateLLPIN.js";

// Identify the input and call the appropriate validator.
export function validateIdentifier(input) {
  const identifier = String(input ?? "").trim().toUpperCase();

  // Handle empty input.
  if (!identifier) {
    return {
      identifier,
      type: "Unknown",
      formatValid: false,
      errors: [
        {
          field: "Input",
          message: "Please enter a CIN or LLPIN."
        }
      ],
      details: null
    };
  }

  // A CIN has 21 characters.
  if (identifier.length === 21) {
    return validateCIN(identifier);
  }

  // A domestic LLPIN uses a hyphen separator.
  // Even if other characters are incorrect,
  // send it to the LLPIN validator for detailed errors.
  if (identifier.includes("-")) {
    return validateLLPIN(identifier);
  }

  // An 8-character input may be an incorrectly
  // structured LLPIN, so let its validator explain why.
  if (identifier.length === 8) {
    return validateLLPIN(identifier);
  }

  // Input does not match either identifier's
  // basic identifying characteristics.
  return {
    identifier,
    type: "Unknown",
    formatValid: false,
    errors: [
      {
        field: "Identifier type",
        message: "Input does not match the expected CIN or LLPIN structure."
      }
    ],
    details: null
  };
}