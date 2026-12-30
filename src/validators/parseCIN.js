import { stateCodes } from "../data/stateCodes.js";
import { companyTypes } from "../data/companyTypes.js";

// Extract information from a structurally valid CIN.
export function parseCIN(cin) {
  const companyTypeCode = cin.slice(12, 15);

  const companyType = companyTypes[companyTypeCode];

  return {
    listingStatusCode: cin[0],

    listingStatus:
      cin[0] === "L" ? "Listed" : "Unlisted",

    industryCode: cin.slice(1, 6),

    stateCode: cin.slice(6, 8),

    state: stateCodes[cin.slice(6, 8)],

    incorporationYear: cin.slice(8, 12),

    companyTypeCode,

    companyType:
      companyType?.description || "Unrecognised company type code",

    publicPrivate:
      companyType?.publicPrivate || "Not determined",

    companyTypeRecognised: Boolean(companyType),

    registrationNumber: cin.slice(15, 21)
  };
}