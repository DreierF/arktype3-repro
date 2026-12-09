import * as v from 'valibot';
import type { EnumClass, EnumEntry } from '../enums/EnumClass.ts';

/** @return The schema of a parameter that holds the name of one enum entry. A missing parameter takes the default. */
export function enumType<const E extends string, T extends EnumEntry<E>>(enumClass: EnumClass<E, T>, defaultValue: T) {
	return v.optional(v.picklist(enumClass.values.map(entry => entry.name)), defaultValue.name);
}

/**
 * @return The entries of a multi-select filter over an enum, with one boolean parameter per entry. A bitset keeps old
 *   URLs valid when the enum gains an entry.
 */
export function enumBitSetEntries<const E extends string, T extends EnumEntry<E>>(
	enumClass: EnumClass<E, T>,
	defaultValues: readonly T[]
): Record<E, v.OptionalSchema<v.BooleanSchema<undefined>, boolean>> {
	const defaultNames = new Set<E>(defaultValues.map(entry => entry.name));
	return Object.fromEntries(
		enumClass.values.map(entry => [entry.name, v.optional(v.boolean(), defaultNames.has(entry.name))])
	) as Record<E, v.OptionalSchema<v.BooleanSchema<undefined>, boolean>>;
}
