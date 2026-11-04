/**
 * Brampton Girls Program Free Assessment — GoHighLevel booking widget.
 *
 * Migrated 2026-10-21 from the previous custom-coded form (Turnstile +
 * EmailJS / Google Sheets backend) to a GHL booking widget.
 *
 * GHL booking URL (provided by site owner — do not change):
 *   https://api.leadconnectorhq.com/widget/booking/Jn7CWDe8UIyohb4eo5gp
 *
 * The original implementation is preserved for rollback at:
 *   src/pages/legacy/free_trial_brampton_girls.legacy.jsx
 * Restore instructions:
 *   docs/ghl-migration/brampton-girls-free-assessment.md
 *
 * The GHL loader script is injected once via useEffect instead of a JSX
 * <script> tag, which would not execute reliably in an SPA.
 */
import { useEffect } from "react";
import SEOHead from "../components/SEOHead";
import "../css/trial.css";

const GHL_EMBED_SCRIPT_SRC = "https://link.msgsndr.com/js/form_embed.js";

function TrialBramptonGirls() {
  useEffect(() => {
    // Load the GHL form embed script once (shared loader, safe to keep loaded
    // when navigating away — it only acts on GHL form iframes).
    if (!document.querySelector(`script[src="${GHL_EMBED_SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = GHL_EMBED_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <SEOHead
        title="Free Soccer Trial Brampton Girls Program | Book Now | Auriga FC"
        description="Book a free soccer trial session for the Brampton Girls Program. Experience Auriga FC's professional youth coaching for ages 4-13. Limited spots - register today!"
        keywords="free soccer trial brampton girls, girls soccer trial brampton, kids soccer trial brampton girls program, free youth soccer session brampton girls"
      />

      <div className="trial-hero">
        <div className="trial-hero-overlay" />
        <div className="trial-hero-container">
          <h1 className="trial-hero-title">Brampton Girls Program Free Assessment</h1>
          <p className="trial-hero-text">
            Book a free assessment session for your child and experience Auriga
            Football Club training firsthand.
          </p>
        </div>
      </div>

      <section className="trial-section">
        <div className="trial-container">
          <div className="trial-card">
            <div className="trial-form-header">
              <span className="trial-label">Brampton Girls Program Location</span>
              <h2 className="trial-form-title">Free Assessment Registration</h2>
              <p className="trial-notice">
                Free assessment availability at our Brampton Girls Program location is currently limited.
                Please contact us directly if no dates are available.
              </p>
              <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", padding: "12px 20px", borderRadius: "10px", marginTop: "16px", display: "inline-block" }}>
                <span style={{ color: "#10b981", fontWeight: "800", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Fall & Winter Program Runs Strictly on Thursdays
                </span>
              </div>
            </div>

            {/* GHL BOOKING WIDGET */}
            <div className="ghl-embed-wrapper" style={{ width: "100%" }}>
              <iframe
                src="https://api.leadconnectorhq.com/widget/booking/Jn7CWDe8UIyohb4eo5gp"
                allow="payment"
                style={{ width: "100%", border: "none", overflow: "hidden" }}
                scrolling="no"
                id="Jn7CWDe8UIyohb4eo5gp_1793800121131"
                title="Brampton Girls Free Assessment Booking"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TrialBramptonGirls;
