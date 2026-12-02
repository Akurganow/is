import isMap from './is-map.js'
import isObject from './is-object.js'
import isSet from './is-set.js'

/**
 * Checks if a given value is an object with no own enumerable string keys.
 *
 * Only values tagged `[object Object]` qualify, so arrays, `Map` and `Set` are
 * rejected; a `Map` or `Set` is rejected even if its `Symbol.toStringTag` is
 * spoofed as `'Object'`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is an empty object, false otherwise.
 */
export default function isEmptyObject(value: unknown): boolean {
	// isObject relies on the value's tag, which a Map/Set subclass can spoof
	// as 'Object' via Symbol.toStringTag — instanceof catches those, and a
	// (possibly non-empty) Map/Set must never count as an empty plain object.
	return (
		isObject(value) &&
		!isMap(value) &&
		!isSet(value) &&
		Object.keys(value).length === 0
	)
}
