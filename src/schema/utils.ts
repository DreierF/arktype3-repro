import { type ArkError, ArkErrors, lineOf, TraversalError, type Type } from 'arktype';

/** A search schema, as a route declares it. */
export type SearchSchema = Type<Record<string, unknown>>;

/** A property of an object schema in the JSON representation of the schema. */
type PropertyJson = { key: string; default?: unknown };

/**
 * The JSON representation of an object schema. The build bakes it into the precompiled validator, which has none of
 * the introspection members of a Type, like `props` or `pick`.
 */
type ObjectSchemaJson = { required?: PropertyJson[]; optional?: PropertyJson[] };

function getJson(searchSchema: SearchSchema): ObjectSchemaJson {
	return searchSchema.json as ObjectSchemaJson;
}

/**
 * @return The default values of the parameters of the schema that declare one. The schema validates only together
 *   with its required parameters, so these come from the given search. Empty if one of them is missing or invalid.
 */
export function getDefaults(searchSchema: SearchSchema, search: Record<string, unknown> = {}): Record<string, unknown> {
	const requiredKeys = new Set(getJson(searchSchema).required?.map(property => property.key));
	const result = searchSchema(Object.fromEntries(Object.entries(search).filter(([key]) => requiredKeys.has(key))));
	if (result instanceof ArkErrors) {
		return {};
	}
	const defaultedKeys = new Set(getDefaultedKeys(searchSchema));
	return Object.fromEntries(Object.entries(result).filter(([key]) => defaultedKeys.has(key)));
}

/** @return The keys of all parameters of the schema. */
export function getSchemaKeys(searchSchema: SearchSchema): string[] {
	const json = getJson(searchSchema);
	return [...(json.required ?? []), ...(json.optional ?? [])].map(property => property.key);
}

/** @return The keys of the parameters that declare a default. */
export function getDefaultedKeys(searchSchema: SearchSchema): string[] {
	return (getJson(searchSchema).optional ?? [])
		.filter((property: PropertyJson) => 'default' in property)
		.map(property => property.key);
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
		const replacedValues = result.issues.map(
			(error: ArkError) => `${lineOf(error)} (was ${JSON.stringify(error.data)})`
		);
		console.warn('Replaced invalid search parameters with their defaults: ' + replacedValues.join('; '));
		return fallbackResult;
	};
}
