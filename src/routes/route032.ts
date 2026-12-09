import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader032 } from '../loaders/loader032.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';

const searchSchema = type({
	'connector-ref': SNAPSHOT_REF,
	context: 'string?',
	grouping: 'string?',
	scope: 'string?',
	anchor: 'string?'
});

/** The models view of the compare section. */
export const Route = defineView({
	path: '/compare/models',
	view: () => import('../app/views/View032.ts'),
	searchSchema,
	loader: loader032
});
