import { defineView } from '../base/defineView.ts';
import { loader044 } from '../loaders/loader044.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { MEASURE_SELECTION_SCHEMA } from '../schema/MeasureSelection.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...COMMON_DIFF_SEARCH_SCHEMA.entries,
	...MEASURE_SELECTION_SCHEMA.entries,
	'overlay-mode': v.optional(v.picklist(['overview', 'details', 'history']), 'overview')
});

/** The measures view of the diff section. */
export const Route = defineView({
	path: '/diff/measures',
	view: () => import('../app/views/View044.ts'),
	searchSchema,
	loader: loader044,
	storedSearchParams: getSchemaKeys(searchSchema)
});
