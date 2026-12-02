import getTag from './get-tag.js'
import hasConstructorNamed from './has-constructor-named.js'

/**
 * Checks if a given value is a generator function or an async generator function.
 *
 * Requires both the `[object GeneratorFunction]` / `[object AsyncGeneratorFunction]`
 * tag and a matching constructor name. This rejects casual `Symbol.toStringTag`
 * spoofs but is not a brand check.
 *
 * @param {unknown} value - The value to check.
 * @returns {boolean} True if the value is a (async) generator function, false otherwise.
 */
export default function isGeneratorFunction(
	value: unknown,
): value is (
	...args: unknown[]
) => Generator<unknown> | AsyncGenerator<unknown> {
	if (typeof value !== 'function') return false

	const tag = getTag(value)

	// The tag alone can be spoofed by defining Symbol.toStringTag on a plain
	// function, so also require the constructor name to match the tag. This
	// raises the bar (plain objects and casual tag spoofs are rejected) but is
	// not a brand check: a forger who also fakes `constructor` still passes.
	// True brand checks need engine internals (cf. Node's util.types).
	if (tag === '[object GeneratorFunction]') {
		return hasConstructorNamed(value, 'GeneratorFunction')
	}

	if (tag === '[object AsyncGeneratorFunction]') {
		return hasConstructorNamed(value, 'AsyncGeneratorFunction')
	}

	return false
}
