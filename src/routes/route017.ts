import { defineView } from '../base/defineView.ts';
import { loader017 } from '../loaders/loader017.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';

const searchSchema = SNAPSHOT_SCHEMA.and({
	origin: 'string?'
});

/** The overview view of the layouts section. */
export const Route = defineView({
	path: '/layouts/overview',
	view: () => import('../app/views/View017.ts'),
	searchSchema,
	loader: loader017
});
