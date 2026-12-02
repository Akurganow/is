import getTypedArrayTag from './get-typed-array-tag.js'

/**
 * Checks if a given value is a `Uint32Array`.
 *
 * Reads the internal [[TypedArrayName]] slot, so it works across realms and
 * cannot be fooled by `Symbol.toStringTag`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a `Uint32Array`, false otherwise.
 */
export default function isUint32Array(value: unknown): value is Uint32Array {
	return getTypedArrayTag(value) === 'Uint32Array'
}
