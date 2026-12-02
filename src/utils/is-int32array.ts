import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is an `Int32Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an `Int32Array`, false otherwise.
 */
export default function isInt32Array(value: unknown): value is Int32Array {
	return getTypedArrayTag(value) === 'Int32Array'
}
