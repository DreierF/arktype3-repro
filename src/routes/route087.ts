import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader087 } from '../loaders/loader087.ts';

const searchSchema = type({
	'show-entry': 'boolean = false',
	entry: 'string?',
	token: 'string?',
	section: 'string?',
	mode: 'string?',
	'widget-index': 'number?'
});

/** The agents view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agents',
	view: () => import('../app/views/View087.ts'),
	searchSchema,
	loader: loader087,
	storedSearchParams: ['show-entry']
});
