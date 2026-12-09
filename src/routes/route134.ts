import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader134 } from '../loaders/loader134.ts';

const searchSchema = type({
	'show-rule': 'boolean = true'
});

/** The linked-accounts view of the user section. */
export const Route = defineView({
	path: '/user/linked-accounts',
	view: () => import('../app/views/View134.ts'),
	searchSchema,
	loader: loader134,
	storedSearchParams: ['show-rule']
});
