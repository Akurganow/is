import getTag from './get-tag.js'

/**
 * Checks if a given value is a regular (non-async, non-generator) function.
 *
 * Classes are tagged `[object Function]` too and return true; use `isClass`
 * to tell them apart. Async functions, generator functions and async
 * generator functions have their own tags and return false; use
 * `isAsyncFunction` or `isGeneratorFunction` for those.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is tagged `[object Function]`, false otherwise.
 */
// biome-ignore lint/complexity/noBannedTypes: the broad `Function` type predicate is the published public API of isFunction and must not change
export default function isFunction(value: unknown): value is Function {
	return getTag(value) === '[object Function]'
}
