import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader077 } from '../loaders/loader077.ts';

const searchSchema = type({
	check: "string = ''",
	anchor: 'string?',
	'show-rule': 'boolean = false'
});

/** The rating-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-edit',
	view: () => import('../app/views/View077.ts'),
	searchSchema,
	loader: loader077,
	storedSearchParams: ['show-rule']
});
