import { defineView } from '../base/defineView.ts';
import { loader119 } from '../loaders/loader119.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = SOURCE_SELECTION_SCHEMA.and(SNAPSHOT_SCHEMA).and({
	profile: 'string?'
});

/** The changed view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/changed',
	view: () => import('../app/views/View119.ts'),
	searchSchema,
	loader: loader119
});
