// Validate the format of an Indian domestic LLPIN.

export function validateLLPIN(input) {
  // Remove surrounding spaces and convert to uppercase.
  const llpin = input.trim().toUpperCase();

  const errors = [];

  // Step 1: Check whether the input is empty.
  if (!llpin) {
    return {
      identifier: llpin,
      type: "LLPIN",
      formatValid: false,
      errors: [
        {
          field: "Input",
          message: "LLPIN cannot be empty."
        }
      ],
      details: null
    };
  }

  // Step 2: Check total length.
  if (llpin.length !== 8) {
    return {
      identifier: llpin,
      type: "LLPIN",
      formatValid: false,
      errors: [
        {
          field: "Length",
          message: `LLPIN must contain exactly 8 characters, including the hyphen. Received ${llpin.length}.`
        }
      ],
      details: null
    };
  }

  // Step 3: Extract individual sections.
  const details = {
    prefix: llpin.slice(0, 3),
    separator: llpin[3],
    registrationNumber: llpin.slice(4, 8)
  };

  // Step 4: Validate the first three characters.
  if (!/^[A-Z]{3}$/.test(details.prefix)) {
    errors.push({
      field: "Prefix",
      message: "The first 3 characters must contain only letters (A-Z)."
    });
  }

  // Step 5: Validate the hyphen.
  if (details.separator !== "-") {
    errors.push({
      field: "Separator",
      message: "The fourth character must be a hyphen (-)."
    });
  }

  // Step 6: Validate the last four characters.
  if (!/^\d{4}$/.test(details.registrationNumber)) {
    errors.push({
      field: "Registration number",
      message: "The last 4 characters must contain only digits (0-9)."
    });
  }

  // Step 7: Return the result.
  return {
    identifier: llpin,
    type: "LLPIN",
    formatValid: errors.length === 0,
    errors,
    details
  };
}