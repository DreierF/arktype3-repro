import { defineView } from '../base/defineView.ts';
import { loader019 } from '../loaders/loader019.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';

const searchSchema = SNAPSHOT_SCHEMA;

/** The view view of the layouts section. */
export const Route = defineView({
	path: '/layouts/view',
	view: () => import('../app/views/View019.ts'),
	searchSchema,
	loader: loader019
});
