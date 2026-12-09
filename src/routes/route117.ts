import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader117 } from '../loaders/loader117.ts';

const searchSchema = type({
	'account-index': 'number = 0'
});

/** The worker-log view of the system section. */
export const Route = defineView({
	path: '/system/worker-log',
	view: () => import('../app/views/View117.ts'),
	searchSchema,
	loader: loader117
});
