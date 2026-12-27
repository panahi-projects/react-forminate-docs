const fs = require("fs");
const path = require("path");

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Properties that hold a text for people; it starts with a capital, a class name does not.
const TEXTS =
  /\b(?:label|title|summary|description|placeholder|text|content|message|\w+(?:Message|Text)):\s*"([“A-Z][^"]*[a-z][^"]*)"/g;

/**
 * Translates an example before it is compiled, with the English texts and
 * their translations in i18n/<locale>/examples/<file>.json, and exports its
 * code as `source`. The page thus shows exactly the code that it runs.
 */
module.exports = function exampleLoader(code) {
  const { texts } = this.getOptions();
  const { name, ext } = path.parse(this.resourcePath);

  if (texts) {
    const file = path.join(texts, `${name}.json`);
    this.addDependency(file);
    const translations = JSON.parse(fs.readFileSync(file, "utf8"));
    const warn = (problem) =>
      this.emitWarning(new Error(`${path.relative(this.rootContext, file)}: ${problem}`));

    for (const [, text] of code.matchAll(TEXTS))
      if (!(text in translations)) warn(`no translation for "${text}"`);

    for (const [text, translation] of Object.entries(translations)) {
      // As a string, or as the text of an element
      const pattern = new RegExp(`(["\`]|>\\s*)${escape(text)}(["\`]|\\s*<)`, "g");
      if (code.search(pattern) === -1) warn(`"${text}" is not in the example`);
      code = code.replace(pattern, (_, before, after) => before + translation + after);
    }
  }

  return ext === ".tsx" ? `${code}\nexport const source = ${JSON.stringify(code)};\n` : code;
};
