import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader008 } from '../loaders/loader008.ts';

const searchSchema = type({
	'connector-index': 'number = 0',
	entry: 'string?',
	'reviewer-index': 'number?',
	'focus-mode': "'all' | 'changed' | 'unchanged' = 'all'",
	'show-rule': 'boolean = false',
	'stage-index': 'number = 0',
	'show-origin': 'boolean = false',
	'show-connector': 'boolean = false'
});

/** The users view of the admin section. */
export const Route = defineView({
	path: '/admin/users',
	view: () => import('../app/views/View008.ts'),
	searchSchema,
	loader: loader008,
	storedSearchParams: ['show-rule', 'show-origin', 'show-connector']
});
