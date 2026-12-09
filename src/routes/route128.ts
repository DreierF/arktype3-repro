import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader128 } from '../loaders/loader128.ts';

const searchSchema = type({
	'rule-mode': "'overview' | 'details' | 'history' = 'overview'",
	'show-profile': 'boolean = false',
	release: 'string?',
	'show-check': 'boolean = false',
	section: 'string?',
	'show-rule': 'boolean = false',
	'channel-mode': "'all' | 'changed' | 'unchanged' = 'all'",
	account: 'string?'
});

/** The edit view of the user section. */
export const Route = defineView({
	path: '/user/edit',
	view: () => import('../app/views/View128.ts'),
	searchSchema,
	loader: loader128,
	storedSearchParams: ['show-profile', 'show-check', 'show-rule']
});
