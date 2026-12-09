import { defineView } from '../base/defineView.ts';
import { loader051 } from '../loaders/loader051.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The layouts view of the measures section. */
export const Route = defineView({
	path: '/measures/layouts',
	view: () => import('../app/views/View051.ts'),
	searchSchema,
	loader: loader051
});
