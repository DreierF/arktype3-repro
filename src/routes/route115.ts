import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader115 } from '../loaders/loader115.ts';

const searchSchema = type({
	elements: type('string[]').default(() => [])
});

/** The event-log view of the system section. */
export const Route = defineView({
	path: '/system/event-log',
	view: () => import('../app/views/View115.ts'),
	searchSchema,
	loader: loader115
});
