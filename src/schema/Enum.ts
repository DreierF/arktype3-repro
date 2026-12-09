import { type, type Type } from 'arktype';
import type { Default } from 'arktype/internal/attributes.ts';

/**
 * @return The schema of a parameter that holds the name of one enum entry. A missing parameter takes the default.
 *   The build precompiles the schema at each call, so the caller passes the names as a literal from `EnumNames`.
 */
export function enumType<const E extends string>(names: readonly E[], defaultName: NoInfer<E>): Type<Default<E, E>> {
	// @ts-ignore arktype cannot resolve `default` on an enumeration of a generic element type
	return type.enumerated(...names).default(defaultName);
}

/**
 * @return The schema of a multi-select filter over an enum, with one boolean parameter per entry. A bitset keeps old
 *   URLs valid when the enum gains an entry. The caller passes the names as literals, as for {@link enumType}.
 */
export function enumBitSetType<const E extends string>(
	names: readonly E[],
	defaultNames: ReadonlyArray<NoInfer<E>>
): Type<Record<E, Default<boolean, boolean>>> {
	return type(
		Object.fromEntries(names.map(name => [name, type('boolean').default(defaultNames.includes(name))]))
	) as unknown as Type<Record<E, Default<boolean, boolean>>>;
}
