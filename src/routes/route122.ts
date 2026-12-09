import { defineView } from '../base/defineView.ts';
import { loader122 } from '../loaders/loader122.ts';
import { HEATMAP_VIEW_SCHEMA } from '../schema/HeatmapView.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...HEATMAP_VIEW_SCHEMA.entries,
	...SOURCE_SELECTION_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries
});

/** The scopes view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/scopes',
	view: () => import('../app/views/View122.ts'),
	searchSchema,
	loader: loader122,
	storedSearchParams: getSchemaKeys(searchSchema)
});
