import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader030 } from '../loaders/loader030.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';

const searchSchema = type({
	'stage-ref': SNAPSHOT_REF.optional(),
	item: 'string?',
	account: 'string?',
	context: 'string?',
	'show-release': 'boolean = false',
	'origin-index': 'number?'
});

/** The annotations view of the compare section. */
export const Route = defineView({
	path: '/compare/annotations',
	view: () => import('../app/views/View030.ts'),
	searchSchema,
	loader: loader030,
	storedSearchParams: ['show-release']
});
