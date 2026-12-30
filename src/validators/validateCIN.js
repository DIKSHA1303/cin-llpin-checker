import { stateCodes } from "../data/stateCodes.js";
import { parseCIN } from "./parseCIN.js";

// Validate CIN structure before extracting its information.
export function validateCIN(input) {
  const cin = String(input ?? "").trim().toUpperCase();

  const errors = [];

  // Step 1: Check total length.
  if (cin.length !== 21) {
    return {
      identifier: cin,
      type: "CIN",
      formatValid: false,
      errors: [
        {
          field: "Length",
          message: `CIN must contain exactly 21 characters. Received ${cin.length}.`
        }
      ],
      details: null
    };
  }

  // Step 2: Extract sections temporarily for validation.
  const sections = {
    listingStatus: cin[0],
    industryCode: cin.slice(1, 6),
    stateCode: cin.slice(6, 8),
    incorporationYear: cin.slice(8, 12),
    companyTypeCode: cin.slice(12, 15),
    registrationNumber: cin.slice(15, 21)
  };

  // Step 3: Validate listing status.
  if (!["L", "U"].includes(sections.listingStatus)) {
    errors.push({
      field: "Listing status",
      message: "First character must be L or U."
    });
  }

  // Step 4: Validate industry code.
  if (!/^\d{5}$/.test(sections.industryCode)) {
    errors.push({
      field: "Industry code",
      message: "Industry code must contain exactly 5 digits."
    });
  }

  // Step 5: Validate state code.
  if (!/^[A-Z]{2}$/.test(sections.stateCode)) {
    errors.push({
      field: "State code",
      message: "State code must contain exactly 2 letters."
    });
  } else if (!stateCodes[sections.stateCode]) {
    errors.push({
      field: "State code",
      message: `Unrecognised state code: ${sections.stateCode}.`
    });
  }

  // Step 6: Validate incorporation year.
  if (!/^\d{4}$/.test(sections.incorporationYear)) {
    errors.push({
      field: "Incorporation year",
      message: "Incorporation year must contain exactly 4 digits."
    });
  } else {
    const year = Number(sections.incorporationYear);
    const currentYear = new Date().getFullYear();

    if (year === 0) {
      errors.push({
        field: "Incorporation year",
        message: "Incorporation year cannot be 0000."
      });
    } else if (year > currentYear) {
      errors.push({
        field: "Incorporation year",
        message: "Incorporation year cannot be in the future."
      });
    }
  }

  // Step 7: Validate company type code format.
  if (!/^[A-Z]{3}$/.test(sections.companyTypeCode)) {
    errors.push({
      field: "Company type",
      message: "Company type code must contain exactly 3 letters."
    });
  }

  // Step 8: Validate registration number.
  if (!/^\d{6}$/.test(sections.registrationNumber)) {
    errors.push({
      field: "Registration number",
      message: "Registration number must contain exactly 6 digits."
    });
  }

  // Step 9: Extract details only if validation passes.
  const formatValid = errors.length === 0;

  const details = formatValid
    ? parseCIN(cin)
    : null;

  return {
    identifier: cin,
    type: "CIN",
    formatValid,
    errors,
    details
  };
}