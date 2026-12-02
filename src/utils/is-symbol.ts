/**
 * Checks if a given value is a `symbol` primitive.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a symbol, false otherwise.
 */
export default function isSymbol(value: unknown): value is symbol {
	return typeof value === 'symbol'
}
