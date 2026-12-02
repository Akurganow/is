/**
 * Checks if a given value is a `number` primitive.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a number (including `NaN` and `Infinity`), false otherwise.
 */
export default function isNumber(value: unknown): value is number {
	return typeof value === 'number'
}
