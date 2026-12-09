import { defineView } from '../base/defineView.ts';
import { loader017 } from '../loaders/loader017.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	origin: v.optional(v.string())
});

/** The overview view of the layouts section. */
export const Route = defineView({
	path: '/layouts/overview',
	view: () => import('../app/views/View017.ts'),
	searchSchema,
	loader: loader017
});
