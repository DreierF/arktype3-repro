import { defineView } from '../base/defineView.ts';
import { loader124 } from '../loaders/loader124.ts';
import { HEATMAP_VIEW_SCHEMA } from '../schema/HeatmapView.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = HEATMAP_VIEW_SCHEMA.and(SOURCE_SELECTION_SCHEMA).and(SNAPSHOT_SCHEMA);

/** The unlinked view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/unlinked',
	view: () => import('../app/views/View124.ts'),
	searchSchema,
	loader: loader124,
	storedSearchParams: getSchemaKeys(searchSchema)
});
