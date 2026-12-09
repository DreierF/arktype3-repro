import { defineView } from '../base/defineView.ts';
import { loader125 } from '../loaders/loader125.ts';
import { enumType } from '../schema/Enum.ts';
import { SORT_ORDER_NAMES } from '../schema/EnumNames.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = SOURCE_SELECTION_SCHEMA.and(SAVED_QUERY_VIEW_SCHEMA).and({
	'overlay-order': enumType(SORT_ORDER_NAMES, 'DESCENDING'),
	feature: 'string?'
});

/** The tickets view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/tickets',
	view: () => import('../app/views/View125.ts'),
	searchSchema,
	loader: loader125
});
