import isString from './is-string.js'
import isNumber from './is-number.js'
import isBigint from './is-bigint.js'
import isBoolean from './is-boolean.js'
import isSymbol from './is-symbol.js'
import isUndefined from './is-undefined.js'
import isNull from './is-null.js'

/**
 * Checks if a given value is a primitive: a string, number, bigint, boolean,
 * symbol, `undefined` or `null`.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a primitive, false otherwise.
 */
export default function isPrimitive(
	value: unknown,
): value is string | number | bigint | boolean | symbol | undefined | null {
	return (
		isString(value) ||
		isNumber(value) ||
		isBigint(value) ||
		isBoolean(value) ||
		isSymbol(value) ||
		isUndefined(value) ||
		isNull(value)
	)
}
