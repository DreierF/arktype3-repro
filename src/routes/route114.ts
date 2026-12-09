import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader114 } from '../loaders/loader114.ts';

const searchSchema = type({
	'chart-index': 'number = 0',
	region: 'string?',
	column: "string = ''",
	profile: 'string?',
	entry: 'string?',
	snapshot: 'string?'
});

/** The import-log view of the system section. */
export const Route = defineView({
	path: '/system/import-log',
	view: () => import('../app/views/View114.ts'),
	searchSchema,
	loader: loader114
});
