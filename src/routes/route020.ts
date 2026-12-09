import { defineView } from '../base/defineView.ts';
import { loader020 } from '../loaders/loader020.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA.and({
	anchor: 'string?',
	region: 'string?',
	connector: 'string?',
	'show-feature': 'boolean = false'
});

/** The import view of the layouts section. */
export const Route = defineView({
	path: '/layouts/import',
	view: () => import('../app/views/View020.ts'),
	searchSchema,
	loader: loader020,
	storedSearchParams: getSchemaKeys(searchSchema)
});
