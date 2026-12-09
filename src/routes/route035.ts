import { defineView } from '../base/defineView.ts';
import { loader035 } from '../loaders/loader035.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';

const searchSchema = SNAPSHOT_SCHEMA.and({
	version: 'string?'
});

/** The edit view of the boards section. */
export const Route = defineView({
	path: '/boards/edit',
	view: () => import('../app/views/View035.ts'),
	searchSchema,
	loader: loader035
});
