import { defineView } from '../base/defineView.ts';
import { loader120 } from '../loaders/loader120.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SOURCE_SELECTION_SCHEMA.and(SNAPSHOT_SCHEMA).and({
	version: 'string?'
});

/** The all view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/all',
	view: () => import('../app/views/View120.ts'),
	searchSchema,
	loader: loader120,
	storedSearchParams: getSchemaKeys(searchSchema)
});
