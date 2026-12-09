import { renderView } from '../app/shell/ViewRoot.ts';
import {
	getDefaults,
	getSchemaKeys,
	hasDefaultedKey,
	type SearchSchema,
	withDefaultFallback
} from '../schema/utils.ts';

/** What a route module declares about its view. */
export type ViewOptions<TSearchSchema> = {
	path: string;
	view: () => Promise<unknown>;
	searchSchema: TSearchSchema;
	loader: (search: Record<string, unknown>) => unknown;
	storedSearchParams?: readonly string[];
};

/** A view route, with the search validation that the router applies on each navigation. */
export type ViewRoute = {
	path: string;
	validateSearch: (search: Record<string, unknown>) => Record<string, unknown>;
	/** The default values of the parameters. The search provides the required parameters, which validation needs. */
	getDefaults: (search: Record<string, unknown>) => Record<string, unknown>;
	searchKeys: string[];
	storedSearchParams: readonly string[];
	providesSnapshot: boolean;
	load: (search: Record<string, unknown>) => unknown;
	render: (element: HTMLElement) => Promise<void>;
};

/** @return The route of a view. Reads the keys of the search schema once, when the route tree loads. */
export function defineView<TSearchSchema>(options: ViewOptions<TSearchSchema>): ViewRoute {
	const searchSchema = options.searchSchema as unknown as SearchSchema;
	return {
		path: options.path,
		validateSearch: withDefaultFallback(searchSchema),
		getDefaults: search => getDefaults(searchSchema, search),
		searchKeys: getSchemaKeys(searchSchema),
		storedSearchParams: options.storedSearchParams ?? [],
		providesSnapshot: hasDefaultedKey(searchSchema, 'at'),
		load: options.loader,
		render: element => renderView(element, options.view)
	};
}
