import { defineView } from '../base/defineView.ts';
import { loader109 } from '../loaders/loader109.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SAVED_QUERY_VIEW_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	scope: v.optional(v.string())
});

/** The overview view of the documents section. */
export const Route = defineView({
	path: '/documents/overview',
	view: () => import('../app/views/View109.ts'),
	searchSchema,
	loader: loader109
});
