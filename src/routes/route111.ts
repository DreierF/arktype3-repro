import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader111 } from '../loaders/loader111.ts';

const searchSchema = type({
	provider: 'string?'
});

/** The config-log view of the system section. */
export const Route = defineView({
	path: '/system/config-log',
	view: () => import('../app/views/View111.ts'),
	searchSchema,
	loader: loader111
});
