
import { validateIdentifier } from "../validators/validateIdentifier.js";

// Validate multiple CINs and LLPINs from pasted text.
export function processBatch(input) {
  // Make sure the input is a string.
  const text = String(input ?? "");

  // Handle completely empty input.
  if (!text.trim()) {
    return {
      totalLines: 0,
      blankLineCount: 0,
      uniqueCount: 0,
      duplicateCount: 0,
      validCount: 0,
      invalidCount: 0,
      results: []
    };
  }

  // Split input into individual lines.
  const lines = text.split(/\r\n|\n|\r/);

  const results = [];
  const seen = new Map();

  let blankLineCount = 0;
  let duplicateCount = 0;
  let validCount = 0;
  let invalidCount = 0;

  lines.forEach((line, index) => {
    const identifier = line.trim().toUpperCase();

    // Ignore blank lines.
    if (!identifier) {
      blankLineCount++;
      return;
    }

    // Check whether this identifier appeared earlier.
    if (seen.has(identifier)) {
      const firstLine = seen.get(identifier);

      duplicateCount++;

      results.push({
        ...firstLine.result,
        lineNumber: index + 1,
        duplicate: true,
        duplicateOf: firstLine.lineNumber
      });

      return;
    }

    // Validate this identifier independently.
    const validation = validateIdentifier(identifier);

    const result = {
      ...validation,
      lineNumber: index + 1,
      duplicate: false,
      duplicateOf: null
    };

    results.push(result);

    // Remember the first occurrence.
    seen.set(identifier, {
      lineNumber: index + 1,
      result
    });

    // Count only unique identifiers.
    if (validation.formatValid) {
      validCount++;
    } else {
      invalidCount++;
    }
  });

  return {
    totalLines: lines.length,
    blankLineCount,
    uniqueCount: seen.size,
    duplicateCount,
    validCount,
    invalidCount,
    results
  };
}
