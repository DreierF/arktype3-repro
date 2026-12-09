import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader130 } from '../loaders/loader130.ts';

const searchSchema = type({
	anchor: 'string?'
});

/** The preferences view of the user section. */
export const Route = defineView({
	path: '/user/preferences',
	view: () => import('../app/views/View130.ts'),
	searchSchema,
	loader: loader130
});
