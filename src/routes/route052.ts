import { defineView } from '../base/defineView.ts';
import { loader052 } from '../loaders/loader052.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The documents view of the measures section. */
export const Route = defineView({
	path: '/measures/documents',
	view: () => import('../app/views/View052.ts'),
	searchSchema,
	loader: loader052,
	storedSearchParams: getSchemaKeys(searchSchema)
});
