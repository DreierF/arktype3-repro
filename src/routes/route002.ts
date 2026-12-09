import { defineView } from '../base/defineView.ts';
import { loader002 } from '../loaders/loader002.ts';
import { MEASURE_SELECTION_SCHEMA } from '../schema/MeasureSelection.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...MEASURE_SELECTION_SCHEMA.entries,
	owner: v.optional(v.string()),
	'show-grouping': v.optional(v.boolean(), false)
});

/** The detail view of the events section. */
export const Route = defineView({
	path: '/events/detail',
	view: () => import('../app/views/View002.ts'),
	searchSchema,
	loader: loader002,
	storedSearchParams: getSchemaKeys(searchSchema)
});
