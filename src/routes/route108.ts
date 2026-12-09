import { defineView } from '../base/defineView.ts';
import { loader108 } from '../loaders/loader108.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA.and({
	report: 'string?',
	channel: 'string?'
});

/** The detail view of the documents section. */
export const Route = defineView({
	path: '/documents/detail',
	view: () => import('../app/views/View108.ts'),
	searchSchema,
	loader: loader108,
	storedSearchParams: getSchemaKeys(searchSchema)
});
