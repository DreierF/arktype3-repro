import { defineView } from '../base/defineView.ts';
import { loader055 } from '../loaders/loader055.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The tickets view of the measures section. */
export const Route = defineView({
	path: '/measures/tickets',
	view: () => import('../app/views/View055.ts'),
	searchSchema,
	loader: loader055
});
