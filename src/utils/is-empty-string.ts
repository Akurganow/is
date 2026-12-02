import isString from './is-string.js'

/**
 * Checks if a given value is an empty string.
 *
 * The string is trimmed first, so whitespace-only strings count as empty.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a string that is empty after trimming, false otherwise.
 */
export default function isEmptyString(value: unknown): boolean {
	return isString(value) && value.trim().length === 0
}
