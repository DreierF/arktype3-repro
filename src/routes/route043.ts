import { defineView } from '../base/defineView.ts';
import { loader043 } from '../loaders/loader043.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA;

/** The input view of the diff section. */
export const Route = defineView({
	path: '/diff/input',
	view: () => import('../app/views/View043.ts'),
	searchSchema,
	loader: loader043
});
