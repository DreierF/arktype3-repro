import { defineView } from '../base/defineView.ts';
import { loader057 } from '../loaders/loader057.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The tags view of the measures section. */
export const Route = defineView({
	path: '/measures/tags',
	view: () => import('../app/views/View057.ts'),
	searchSchema,
	loader: loader057
});
