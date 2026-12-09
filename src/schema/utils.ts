import { ArkErrors, lineOf, TraversalError, type Type } from 'arktype';

/** A search schema, as a route declares it. */
export type SearchSchema = Type<Record<string, unknown>>;

/** @return The default values of the parameters of the schema that declare one. */
export function getDefaults(searchSchema: SearchSchema): Record<string, unknown> {
	const defaults = searchSchema.pick(...getDefaultedKeys(searchSchema))({});
	if (defaults instanceof ArkErrors) {
		console.error(defaults.summary);
		return {};
	}
	return defaults;
}

/** @return The keys of all parameters of the schema. */
export function getSchemaKeys(searchSchema: SearchSchema): string[] {
	return searchSchema.props.map(prop => prop.key as string);
}

/** @return The keys of the parameters that declare a default. */
export function getDefaultedKeys(searchSchema: SearchSchema): string[] {
	return searchSchema.props.filter(prop => 'default' in prop).map(prop => prop.key as string);
}

/** Whether the schema declares the parameter with a default. */
export function hasDefaultedKey(searchSchema: SearchSchema, key: string): boolean {
	return getDefaultedKeys(searchSchema).includes(key);
}

/** The error that the validator of {@link withDefaultFallback} throws for search parameters it cannot repair. */
export class InvalidSearchParamsError extends TraversalError {}

/**
 * @return A validator that replaces invalid values with their defaults. It throws {@link InvalidSearchParamsError} if
 *   an invalid parameter has no default. A parameter with the value `undefined` counts as missing.
 */
export function withDefaultFallback(
	searchSchema: SearchSchema
): (search: Record<string, unknown>) => Record<string, unknown> {
	const defaultedKeys = new Set<PropertyKey>(getDefaultedKeys(searchSchema));
	return search => {
		const definedSearch = Object.fromEntries(Object.entries(search).filter(([, value]) => value !== undefined));
		const result = searchSchema(definedSearch);
		if (!(result instanceof ArkErrors)) {
			return result;
		}
		const fallbackSearch: Record<PropertyKey, unknown> = { ...definedSearch };
		for (const error of result) {
			const key = error.path.at(0);
			if (key === undefined || !defaultedKeys.has(key)) {
				throw new InvalidSearchParamsError(result);
			}
			// A missing key takes its default.
			delete fallbackSearch[key];
		}
		const fallbackResult = searchSchema(fallbackSearch);
		if (fallbackResult instanceof ArkErrors) {
			throw new InvalidSearchParamsError(fallbackResult);
		}
		const replacedValues = result.issues.map(error => `${lineOf(error)} (was ${JSON.stringify(error.data)})`);
		console.warn('Replaced invalid search parameters with their defaults: ' + replacedValues.join('; '));
		return fallbackResult;
	};
}
