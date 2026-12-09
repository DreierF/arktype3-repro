import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader125 } from '../loaders/loader125.ts';
import { enumType } from '../schema/Enum.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = SOURCE_SELECTION_SCHEMA.and(SAVED_QUERY_VIEW_SCHEMA).and({
	'overlay-order': enumType(SortOrder, SortOrder.DESCENDING),
	feature: 'string?'
});

/** The tickets view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/tickets',
	view: () => import('../app/views/View125.ts'),
	searchSchema,
	loader: loader125
});
