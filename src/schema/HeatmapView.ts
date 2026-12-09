import * as v from 'valibot';
import { TIME_POINT } from './TimePoint.ts';
import { searchObject } from './utils.ts';

/** The parameters of the heatmap views. */
export const HEATMAP_VIEW_SCHEMA = searchObject({
	baseline: v.optional(TIME_POINT),
	end: v.optional(TIME_POINT),
	'filter-query': v.optional(v.string()),
	'cell-states': v.optional(v.array(v.string()), () => []),
	'hide-unchanged': v.optional(v.boolean(), false),
	'show-details': v.optional(v.boolean(), false),
	'map-mode': v.optional(v.picklist(['files', 'rows', 'cells']), 'cells')
});
