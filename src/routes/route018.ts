import { defineView } from '../base/defineView.ts';
import { loader018 } from '../loaders/loader018.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA.and({
	template: 'string?'
});

/** The edit view of the layouts section. */
export const Route = defineView({
	path: '/layouts/edit',
	view: () => import('../app/views/View018.ts'),
	searchSchema,
	loader: loader018,
	storedSearchParams: getSchemaKeys(searchSchema)
});
