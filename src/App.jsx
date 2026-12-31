
import { useState } from "react";
import { processBatch } from "./utils/processBatch";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [batchResults, setBatchResults] = useState(null);
  const [error, setError] = useState("");

  function handleCheck() {
    if (!input.trim()) {
      setError("Please enter at least one CIN or LLPIN.");
      setBatchResults(null);
      return;
    }

    const results = processBatch(input);

    setBatchResults(results);
    setError("");
  }

  function handleClear() {
    setInput("");
    setBatchResults(null);
    setError("");
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <span>FileSure</span>
          <span className="brand-divider">/</span>
          <span className="tool-name">Identifier Checker</span>
        </div>

        <span className="beta-label">BETA</span>
      </header>

      <main className="main-content">
        <section className="page-heading">
          <p className="eyebrow">COMPANY & LLP TOOLS</p>
          <h1>Identifier Checker</h1>
          <p className="page-description">
            Check the format of Indian Company Identification Numbers
            (CINs) and Limited Liability Partnership Identification
            Numbers (LLPINs) in one place.
          </p>
        </section>

        <section className="input-panel">
          <div className="section-heading">
            <div>
              <h2>Enter identifiers</h2>
              <p>Paste your CINs or LLPINs below to get started.</p>
            </div>
            <span className="input-hint">One per line</span>
          </div>

          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={
              "Paste identifiers here...\n\nExample:\nL17110MH1973PLC019786\nABC-1234"
            }
            spellCheck="false"
            aria-label="Enter CINs or LLPINs, one per line"
          />

          <div className="input-footer">
            <span className="character-count">
              {input.trim()
                ? input.split(/\r\n|\n|\r/).filter(line => line.trim()).length
                : 0}{" "}
              non-empty lines
            </span>

            <div className="actions">
              <button
                className="clear-button"
                onClick={handleClear}
                type="button"
              >
                Clear
              </button>

              <button
                className="check-button"
                onClick={handleCheck}
                type="button"
              >
                Check identifiers
                <span aria-hidden="true"> →</span>
              </button>
            </div>
          </div>

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="results-section" aria-live="polite">
          {!batchResults ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h2>Your results will appear here</h2>
              <p>
                Enter one or more identifiers above and select
                "Check identifiers" to see the validation results.
              </p>
            </div>
          ) : (
            <>
              <div className="results-heading">
                <div>
                  <h2>Validation results</h2>
                  <p>
                    {batchResults.uniqueCount} unique identifiers checked
                  </p>
                </div>
                <span className="results-complete">Completed</span>
              </div>

              <div className="summary-grid">
                <div className="summary-card">
                  <span>Total unique</span>
                  <strong>{batchResults.uniqueCount}</strong>
                </div>

                <div className="summary-card valid-summary">
                  <span>Valid format</span>
                  <strong>{batchResults.validCount}</strong>
                </div>

                <div className="summary-card invalid-summary">
                  <span>Invalid format</span>
                  <strong>{batchResults.invalidCount}</strong>
                </div>

                <div className="summary-card">
                  <span>Duplicates</span>
                  <strong>{batchResults.duplicateCount}</strong>
                </div>
              </div>

              <div className="results-list">
                {batchResults.results.map((result, index) => (
                  <article
                    className="result-item"
                    key={`${result.lineNumber}-${index}`}
                  >
                    <div className="result-top">
                      <div className="result-identifier">
                        <span className="line-number">
                          Line {result.lineNumber}
                        </span>
                        <h3>{result.identifier}</h3>
                      </div>

                      <span
                        className={`status ${
                          result.formatValid ? "status-valid" : "status-invalid"
                        }`}
                      >
                        {result.formatValid ? "Valid format" : "Invalid format"}
                      </span>
                    </div>

                    <div className="result-meta">
                      <span>Type: {result.type}</span>

                      {result.duplicate && (
                        <span className="duplicate-label">
                          Duplicate of line {result.duplicateOf}
                        </span>
                      )}
                    </div>

                    {result.details && (
                      <div className="details-grid">
                        {result.type === "CIN" && (
                          <>
                            <div>
                              <span>Listing status</span>
                              <strong>{result.details.listingStatus}</strong>
                            </div>
                            <div>
                              <span>State</span>
                              <strong>{result.details.state}</strong>
                            </div>
                            <div>
                              <span>Incorporation year</span>
                              <strong>{result.details.incorporationYear}</strong>
                            </div>
                            <div>
                              <span>Company type</span>
                              <strong>{result.details.companyType}</strong>
                            </div>
                          </>
                        )}

                        {result.type === "LLPIN" && (
                          <div>
                            <span>Registration number</span>
                            <strong>
                              {result.details.registrationNumber}
                            </strong>
                          </div>
                        )}
                      </div>
                    )}

                    {result.errors?.length > 0 && (
                      <div className="validation-errors">
                        <strong>Issues found</strong>
                        <ul>
                          {result.errors.map((item, errorIndex) => (
                            <li key={errorIndex}>
                              <span>{item.field}:</span> {item.message}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <p className="results-disclaimer">
                Format validation only. A valid format does not confirm
                that an identifier exists in MCA records or that the
                company or LLP is currently active.
              </p>
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        <span>Developed by Diksha Gadhave </span>
        <span>Assignment for Filesure</span>
      </footer>
    </div>
  );
}

export default App;
