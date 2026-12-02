import * as is from '../src'
import hasConstructorNamed from '../src/utils/has-constructor-named'

describe('hasConstructorNamed (internal helper)', () => {
	test('matches the name of the value’s constructor', () => {
		expect(hasConstructorNamed(async () => {}, 'AsyncFunction')).toBe(true)
		expect(hasConstructorNamed(function* () {}, 'GeneratorFunction')).toBe(true)
		expect(hasConstructorNamed(() => {}, 'AsyncFunction')).toBe(false)
	})

	test('is false when constructor is missing or not a function', () => {
		expect(hasConstructorNamed(Object.create(null), 'Object')).toBe(false)
		expect(hasConstructorNamed({ constructor: 'Object' }, 'Object')).toBe(false)
	})

	test('is not part of the public API', () => {
		expect('hasConstructorNamed' in is).toBe(false)
	})
})
