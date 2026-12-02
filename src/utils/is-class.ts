/**
 * Checks if a given value is a class.
 *
 * Inspects the function's source text, so classes transpiled to plain
 * functions (e.g. ES5 output of TypeScript or Babel) are not detected.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a class, false otherwise.
 */
export default function isClass(value: unknown): boolean {
	return typeof value === 'function' && /^\s*class[\s{]/.test(value.toString())
}
