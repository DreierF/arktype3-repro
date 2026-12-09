import { defineView } from '../base/defineView.ts';
import { loader126 } from '../loaders/loader126.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA;

/** The inventory view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/inventory',
	view: () => import('../app/views/View126.ts'),
	searchSchema,
	loader: loader126,
	storedSearchParams: getSchemaKeys(searchSchema)
});
