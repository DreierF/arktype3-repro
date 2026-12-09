import { defineView } from '../base/defineView.ts';
import { loader056 } from '../loaders/loader056.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The assets view of the measures section. */
export const Route = defineView({
	path: '/measures/assets',
	view: () => import('../app/views/View056.ts'),
	searchSchema,
	loader: loader056,
	storedSearchParams: getSchemaKeys(searchSchema)
});
