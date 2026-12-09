import { defineView } from '../base/defineView.ts';
import { loader054 } from '../loaders/loader054.ts';
import { MEASURE_TABLE_SEARCH_SCHEMA } from '../schema/MeasureTable.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = MEASURE_TABLE_SEARCH_SCHEMA;

/** The scopes view of the measures section. */
export const Route = defineView({
	path: '/measures/scopes',
	view: () => import('../app/views/View054.ts'),
	searchSchema,
	loader: loader054,
	storedSearchParams: getSchemaKeys(searchSchema)
});
