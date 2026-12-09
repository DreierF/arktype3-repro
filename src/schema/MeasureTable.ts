import * as v from 'valibot';
import { SortOrder } from '../enums/SortOrder.ts';
import { SNAPSHOT_SCHEMA } from './Snapshot.ts';
import { enumType } from './Enum.ts';
import { MEASURE_SELECTION_SCHEMA } from './MeasureSelection.ts';
import { TIME_POINT } from './TimePoint.ts';
import { searchObject } from './utils.ts';

/** The parameters of the measure table views. */
export const MEASURE_TABLE_SEARCH_SCHEMA = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	...MEASURE_SELECTION_SCHEMA.entries,
	trend: v.optional(v.boolean(), false),
	'show-all-measures': v.optional(v.boolean(), false),
	'sort-column': v.optional(v.string()),
	'sort-order': enumType(SortOrder, SortOrder.DESCENDING),
	'show-tree': v.optional(v.boolean(), true),
	baseline: v.optional(TIME_POINT)
});
