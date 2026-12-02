import isNumber from './is-number.js'

/**
 * Checks if a given value is the number `NaN`.
 *
 * Unlike the global `isNaN`, it does not coerce: `isNaN('abc')` is false.
 * Published as `isNaN`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is `NaN`, false otherwise.
 */
export default function isNan(value: unknown): value is number {
	return isNumber(value) && Number.isNaN(value)
}
