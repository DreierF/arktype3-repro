import { defineView } from '../base/defineView.ts';
import { loader095 } from '../loaders/loader095.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	topic: v.optional(v.string())
});

/** The audit view of the planning section. */
export const Route = defineView({
	path: '/planning/audit',
	view: () => import('../app/views/View095.ts'),
	searchSchema,
	loader: loader095
});
