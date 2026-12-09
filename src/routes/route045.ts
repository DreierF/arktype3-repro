import { defineView } from '../base/defineView.ts';
import { loader045 } from '../loaders/loader045.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...COMMON_DIFF_SEARCH_SCHEMA.entries,
	...SOURCE_SELECTION_SCHEMA.entries
});

/** The heatmap view of the diff section. */
export const Route = defineView({
	path: '/diff/heatmap',
	view: () => import('../app/views/View045.ts'),
	searchSchema,
	loader: loader045
});
