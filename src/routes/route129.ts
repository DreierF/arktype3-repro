import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader129 } from '../loaders/loader129.ts';

const searchSchema = type({
	'variant-mode': "'files' | 'folders' | 'items' | 'events' = 'files'"
});

/** The tokens view of the user section. */
export const Route = defineView({
	path: '/user/tokens',
	view: () => import('../app/views/View129.ts'),
	searchSchema,
	loader: loader129
});
