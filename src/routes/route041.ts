import { defineView } from '../base/defineView.ts';
import { loader041 } from '../loaders/loader041.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA;

/** The files view of the diff section. */
export const Route = defineView({
	path: '/diff/files',
	view: () => import('../app/views/View041.ts'),
	searchSchema,
	loader: loader041
});
