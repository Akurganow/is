import isMap from './is-map.js'

/**
 * Checks if a given value is a `Map` with no entries.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an empty `Map`, false otherwise.
 */
export default function isEmptyMap(value: unknown): value is Map<never, never> {
	return isMap(value) && value.size === 0
}
