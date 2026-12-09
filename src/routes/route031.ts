import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader031 } from '../loaders/loader031.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';

const searchSchema = type({
	'report-ref': SNAPSHOT_REF,
	node: 'string?',
	anchor: 'string?'
});

/** The tags view of the compare section. */
export const Route = defineView({
	path: '/compare/tags',
	view: () => import('../app/views/View031.ts'),
	searchSchema,
	loader: loader031
});
