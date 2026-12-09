import { defineView } from '../base/defineView.ts';
import { loader060 } from '../loaders/loader060.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';
import { SEGMENT_SCHEMA } from '../schema/Segment.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA.and(SEGMENT_SCHEMA).and({
	'session-mode': "'all' | 'changed' | 'unchanged' = 'all'"
});

/** The runs view of the measures section. */
export const Route = defineView({
	path: '/measures/runs',
	view: () => import('../app/views/View060.ts'),
	searchSchema,
	loader: loader060,
	storedSearchParams: getSchemaKeys(searchSchema)
});
