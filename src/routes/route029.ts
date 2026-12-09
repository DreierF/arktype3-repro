import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader029 } from '../loaders/loader029.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';

const searchSchema = type({
	layout: 'string?',
	session: 'string?',
	goal: 'string?',
	feature: 'string?',
	'overlay-ref': SNAPSHOT_REF,
	'snapshot-ref': SNAPSHOT_REF,
	section: 'string?',
	'column-index': 'number?',
	'range-index': 'number?',
	'show-mode': 'boolean?',
	widget: 'string?',
	'show-report': 'boolean = false',
	'show-layout': 'boolean = false'
});

/** The documents view of the compare section. */
export const Route = defineView({
	path: '/compare/documents',
	view: () => import('../app/views/View029.ts'),
	searchSchema,
	loader: loader029,
	storedSearchParams: ['show-mode', 'show-report', 'show-layout']
});
