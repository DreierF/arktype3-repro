import { defineView } from '../base/defineView.ts';
import { loader121 } from '../loaders/loader121.ts';
import { HEATMAP_VIEW_SCHEMA } from '../schema/HeatmapView.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = HEATMAP_VIEW_SCHEMA.and(SOURCE_SELECTION_SCHEMA).and(SNAPSHOT_SCHEMA);

/** The layouts view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/layouts',
	view: () => import('../app/views/View121.ts'),
	searchSchema,
	loader: loader121
});
