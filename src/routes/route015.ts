import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader015 } from '../loaders/loader015.ts';

const searchSchema = type({
	variants: type('string[]').default(() => []),
	chart: 'string?'
});

/** The instances view of the admin section. */
export const Route = defineView({
	path: '/admin/instances',
	view: () => import('../app/views/View015.ts'),
	searchSchema,
	loader: loader015
});
