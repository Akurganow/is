import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is an `Int16Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an `Int16Array`, false otherwise.
 */
export default function isInt16Array(value: unknown): value is Int16Array {
	return getTypedArrayTag(value) === 'Int16Array'
}
