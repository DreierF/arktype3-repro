import { defineView } from '../base/defineView.ts';
import { loader109 } from '../loaders/loader109.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';

const searchSchema = SAVED_QUERY_VIEW_SCHEMA.and(SNAPSHOT_SCHEMA).and({
	scope: 'string?'
});

/** The overview view of the documents section. */
export const Route = defineView({
	path: '/documents/overview',
	view: () => import('../app/views/View109.ts'),
	searchSchema,
	loader: loader109
});
