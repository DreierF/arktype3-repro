import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader116 } from '../loaders/loader116.ts';

const searchSchema = type({
	'show-origin': 'boolean = false',
	origin: 'string?'
});

/** The service-log view of the system section. */
export const Route = defineView({
	path: '/system/service-log',
	view: () => import('../app/views/View116.ts'),
	searchSchema,
	loader: loader116,
	storedSearchParams: ['show-origin']
});
