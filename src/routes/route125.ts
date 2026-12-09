import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader125 } from '../loaders/loader125.ts';
import { enumType } from '../schema/Enum.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SOURCE_SELECTION_SCHEMA.entries,
	...SAVED_QUERY_VIEW_SCHEMA.entries,
	'overlay-order': enumType(SortOrder, SortOrder.DESCENDING),
	feature: v.optional(v.string())
});

/** The tickets view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/tickets',
	view: () => import('../app/views/View125.ts'),
	searchSchema,
	loader: loader125
});
