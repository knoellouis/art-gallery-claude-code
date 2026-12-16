// Usage: node contrast.mjs <foreground-hex> <background-hex>
// Prints the WCAG 2 contrast ratio and which thresholds the pair meets.
const [fg, bg] = process.argv.slice(2);
if (!fg || !bg) {
  console.error("Usage: node contrast.mjs '#1C1E21' '#E6E7E4'");
  process.exit(1);
}
function luminance(hex) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const [light, dark] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
const ratio = (light + 0.05) / (dark + 0.05);
console.log(`${fg} on ${bg}: ${ratio.toFixed(2)}:1`);
console.log(`  text (4.5:1): ${ratio >= 4.5 ? "pass" : "FAIL"}`);
console.log(`  large text / UI (3:1): ${ratio >= 3 ? "pass" : "FAIL"}`);
console.log(`  AAA text (7:1): ${ratio >= 7 ? "pass" : "fail"}`);
