// textlint config: applies the "wrong -> right" pairs in terminology.txt to
// markdown prose (`npm run check:terms`, `npm run fix:terms`).
const fs = require("node:fs");
const path = require("node:path");

const TERMS_FILE = path.join(__dirname, "terminology.txt");

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Each line is `wrong -> right`. The wrong side is literal text, or a regular
// expression when wrapped in slashes. A straight apostrophe also matches a
// curly one.
function loadTerms(file) {
  const terms = [];
  fs.readFileSync(file, "utf8")
    .split(/\r?\n/)
    .forEach((raw, index) => {
      const line = raw.trim();
      if (line === "" || line.startsWith("#")) return;
      const at = line.lastIndexOf(" -> ");
      const wrong = at < 0 ? "" : line.slice(0, at).trim();
      const right = at < 0 ? "" : line.slice(at + 4).trim();
      if (wrong === "" || right === "") {
        throw new Error(
          `${file}:${index + 1}: expected "wrong -> right", got "${line}"`,
        );
      }
      const isRegExp = wrong.length > 2 && /^\/.*\/$/.test(wrong);
      if (isRegExp) {
        terms.push([wrong.slice(1, -1), right]);
        return;
      }
      const literal = (text) => escapeRegExp(text).replace(/'/g, "['’]");
      // In a literal pair `$` is plain text, not a capture-group reference.
      const plain = (text) => text.replace(/\$/g, "$$$$");
      // Matching ignores case. When both sides start with the same letter and
      // the right side starts lowercase, keep the capital the author typed
      // (intent is one sentence per line, so "Sync'd" opens a sentence).
      const keepsCapital =
        /^[a-z]/.test(right) && wrong[0].toLowerCase() === right[0];
      terms.push(
        keepsCapital
          ? [`(${wrong[0]})${literal(wrong.slice(1))}`, `$1${plain(right.slice(1))}`]
          : [literal(wrong), plain(right)],
      );
    });
  return terms;
}

module.exports = {
  rules: {
    terminology: {
      defaultTerms: false,
      terms: loadTerms(TERMS_FILE),
    },
  },
};
