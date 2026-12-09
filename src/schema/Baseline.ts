import * as v from 'valibot';
import { TIME_POINT } from './TimePoint.ts';
import { searchObject } from './utils.ts';

/** The baseline that an item view compares with. */
export const BASELINE_SEARCH_SCHEMA = searchObject({
	baseline: v.optional(TIME_POINT),
	changedItems: v.optional(v.boolean(), false),
	changedItemsOnly: v.optional(v.boolean(), false)
});
