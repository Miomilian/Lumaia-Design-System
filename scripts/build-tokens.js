/*
 * Design tokens build script (JavaScript version)
 *
 * This script reads the design tokens defined in `design/tokens.json` and writes
 * a CSS file containing custom properties for each token. The generated CSS
 * allows runtime theming via CSS variables. See the README for usage.
 */

const fs = require('fs');
const path = require('path');

// Resolve the path to the tokens file relative to the project root
const tokensPath = path.join(__dirname, '..', 'design', 'tokens.json');
const outputDir = path.join(__dirname, '..', 'packages', 'tokens', 'css');
const outputPath = path.join(outputDir, 'variables.css');

// Load and parse the JSON
const tokensRaw = fs.readFileSync(tokensPath, { encoding: 'utf-8' });
const tokens = JSON.parse(tokensRaw);

let css = ':root {\n';

function flattenTokens(prefix, obj) {
  Object.entries(obj).forEach(([key, value]) => {
    const name = prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
      // For tokens that have nested values (e.g. typography scales) we only
      // create variables for primitive values. Nested objects are flattened by
      // joining keys with a dash.
      flattenTokens(name, value);
    } else {
      const varName = `--${name}`.replace(/\//g, '-');
      css += `  ${varName}: ${value};\n`;
    }
  });
}

// Flatten all top‑level groups (colour, typography, space, etc.)
flattenTokens('', tokens);

css += '}\n';

// Ensure the output directory exists
fs.mkdirSync(outputDir, { recursive: true });

// Write the CSS file
fs.writeFileSync(outputPath, css, { encoding: 'utf-8' });

console.log(`Generated ${outputPath}`);