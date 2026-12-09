import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader069 } from '../loaders/loader069.ts';

const searchSchema = type({
	'show-feature': 'boolean = false'
});

/** The connectors view of the workspace section. */
export const Route = defineView({
	path: '/workspace/connectors',
	view: () => import('../app/views/View069.ts'),
	searchSchema,
	loader: loader069,
	storedSearchParams: ['show-feature']
});
