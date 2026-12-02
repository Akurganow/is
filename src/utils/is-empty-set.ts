import isSet from './is-set.js'

/**
 * Checks if a given value is a `Set` with no entries.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an empty `Set`, false otherwise.
 */
export default function isEmptySet(value: unknown): value is Set<never> {
	return isSet(value) && value.size === 0
}
