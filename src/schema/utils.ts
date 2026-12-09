import * as v from 'valibot';

/** A search schema, as a route declares it. */
export type SearchSchema<TEntries extends v.ObjectEntries = v.ObjectEntries> = v.ObjectSchema<TEntries, undefined>;

/** @return A search schema with the given entries. It keeps undeclared parameters, as the router expects. */
export function searchObject<TEntries extends v.ObjectEntries>(entries: TEntries): SearchSchema<TEntries> {
	return v.looseObject(entries) as unknown as SearchSchema<TEntries>;
}

/** @return The default values of the parameters of the schema that declare one. */
export function getDefaults(searchSchema: SearchSchema): Record<string, unknown> {
	const defaultedEntries = Object.fromEntries(
		getDefaultedKeys(searchSchema).map(key => [key, searchSchema.entries[key]!])
	);
	const defaults = v.safeParse(v.object(defaultedEntries), {});
	if (!defaults.success) {
		console.error(defaults.issues);
		return {};
	}
	return defaults.output;
}

/** @return The keys of all parameters of the schema. */
export function getSchemaKeys(searchSchema: SearchSchema): string[] {
	return Object.keys(searchSchema.entries);
}

/** @return The keys of the parameters that declare a default. */
export function getDefaultedKeys(searchSchema: SearchSchema): string[] {
	return Object.entries(searchSchema.entries)
		.filter(([, entry]) => 'default' in entry && entry.default !== undefined)
		.map(([key]) => key);
}

/** Whether the schema declares the parameter with a default. */
export function hasDefaultedKey(searchSchema: SearchSchema, key: string): boolean {
	return getDefaultedKeys(searchSchema).includes(key);
}

/** The error that the validator of {@link withDefaultFallback} throws for search parameters it cannot repair. */
export class InvalidSearchParamsError extends v.ValiError<SearchSchema> {
	public constructor(issues: [v.InferIssue<SearchSchema>, ...Array<v.InferIssue<SearchSchema>>]) {
		super(issues);
		this.message = issues.map(describeIssue).join('; ');
	}
}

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
		const result = v.safeParse(searchSchema, definedSearch);
		if (result.success) {
			return result.output;
		}
		const fallbackSearch: Record<PropertyKey, unknown> = { ...definedSearch };
		for (const issue of result.issues) {
			const key = issue.path?.[0]?.key;
			if (typeof key !== 'string' || !defaultedKeys.has(key)) {
				throw new InvalidSearchParamsError(result.issues);
			}
			// A missing key takes its default.
			delete fallbackSearch[key];
		}
		const fallbackResult = v.safeParse(searchSchema, fallbackSearch);
		if (!fallbackResult.success) {
			throw new InvalidSearchParamsError(fallbackResult.issues);
		}
		console.warn('Replaced invalid search parameters with their defaults: ' + result.issues.map(describeIssue).join('; '));
		return fallbackResult.output;
	};
}

function describeIssue(issue: v.BaseIssue<unknown>): string {
	return `${v.getDotPath(issue)}: ${issue.message} (was ${JSON.stringify(issue.input)})`;
}
