import { type, type Type } from 'arktype';
import type { Default } from 'arktype/internal/attributes.ts';
import type { EnumClass, EnumEntry } from '../enums/EnumClass.ts';

/** @return The schema of a parameter that holds the name of one enum entry. A missing parameter takes the default. */
export function enumType<const E extends string, T extends EnumEntry<E>>(
	enumClass: EnumClass<E, T>,
	defaultValue: T
): Type<Default<E, E>> {
	// @ts-ignore arktype cannot infer a union that is built as a string at runtime
	return type(enumClass.values.map(entry => `'${entry.name}'`).join('|')).default(defaultValue.name);
}

/**
 * @return The schema of a multi-select filter over an enum, with one boolean parameter per entry. A bitset keeps old
 *   URLs valid when the enum gains an entry.
 */
export function enumBitSetType<const E extends string, T extends EnumEntry<E>>(
	enumClass: EnumClass<E, T>,
	defaultValues: readonly T[]
): Type<Record<E, Default<boolean, boolean>>> {
	const defaultNames = new Set<E>(defaultValues.map(entry => entry.name));
	// @ts-ignore arktype cannot infer an object definition that is built at runtime
	return type(
		enumClass.values.reduce(
			(bitset, entry) => ({ ...bitset, [entry.name]: type('boolean').default(() => defaultNames.has(entry.name)) }),
			{}
		)
	);
}
