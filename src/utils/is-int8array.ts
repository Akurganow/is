import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is an `Int8Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an `Int8Array`, false otherwise.
 */
export default function isInt8Array(value: unknown): value is Int8Array {
	return getTypedArrayTag(value) === 'Int8Array'
}
