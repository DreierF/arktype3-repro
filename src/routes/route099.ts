import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader099 } from '../loaders/loader099.ts';

const searchSchema = type({
	snapshots: type('string[]').default(() => [])
});

/** The reports view of the planning section. */
export const Route = defineView({
	path: '/planning/reports',
	view: () => import('../app/views/View099.ts'),
	searchSchema,
	loader: loader099
});
