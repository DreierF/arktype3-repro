import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader132 } from '../loaders/loader132.ts';

const searchSchema = type({
	topic: 'string?'
});

/** The notifications view of the user section. */
export const Route = defineView({
	path: '/user/notifications',
	view: () => import('../app/views/View132.ts'),
	searchSchema,
	loader: loader132
});
