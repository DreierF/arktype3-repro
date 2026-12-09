import { defineView } from '../base/defineView.ts';
import { loader045 } from '../loaders/loader045.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA.and(SOURCE_SELECTION_SCHEMA);

/** The heatmap view of the diff section. */
export const Route = defineView({
	path: '/diff/heatmap',
	view: () => import('../app/views/View045.ts'),
	searchSchema,
	loader: loader045
});
