import { defineView } from '../base/defineView.ts';
import { loader047 } from '../loaders/loader047.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA;

/** The map view of the diff section. */
export const Route = defineView({
	path: '/diff/map',
	view: () => import('../app/views/View047.ts'),
	searchSchema,
	loader: loader047
});
