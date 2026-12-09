import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader112 } from '../loaders/loader112.ts';

const searchSchema = type({
	mode: 'string?',
	'show-preview': 'boolean = false'
});

/** The custom-log view of the system section. */
export const Route = defineView({
	path: '/system/custom-log',
	view: () => import('../app/views/View112.ts'),
	searchSchema,
	loader: loader112,
	storedSearchParams: ['show-preview']
});
