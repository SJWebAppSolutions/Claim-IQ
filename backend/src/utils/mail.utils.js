// Helpers shared by the contact and referral forms.

// Where form submissions are delivered. Can be overridden with the MAIL_TO
// environment variable (comma-separated for several addresses).
const getFormRecipient = () => process.env.MAIL_TO || "info@claimiqconsulting.com";

// Escape text typed by visitors before putting it into the email's HTML.
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const escapeFields = (data) =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      typeof value === "string" ? escapeHtml(value) : value,
    ])
  );

module.exports = { getFormRecipient, escapeHtml, escapeFields };
