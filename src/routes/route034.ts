import { defineView } from '../base/defineView.ts';
import { loader034 } from '../loaders/loader034.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA;

/** The new view of the boards section. */
export const Route = defineView({
	path: '/boards/new',
	view: () => import('../app/views/View034.ts'),
	searchSchema,
	loader: loader034,
	storedSearchParams: getSchemaKeys(searchSchema)
});
