import { defineView } from '../base/defineView.ts';
import { loader044 } from '../loaders/loader044.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { MEASURE_SELECTION_SCHEMA } from '../schema/MeasureSelection.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA.and(MEASURE_SELECTION_SCHEMA).and({
	'overlay-mode': "'overview' | 'details' | 'history' = 'overview'"
});

/** The measures view of the diff section. */
export const Route = defineView({
	path: '/diff/measures',
	view: () => import('../app/views/View044.ts'),
	searchSchema,
	loader: loader044,
	storedSearchParams: getSchemaKeys(searchSchema)
});
