import * as v from 'valibot';
import { SNAPSHOT_REF } from './Snapshot.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from './ItemFilter.ts';
import { searchObject } from './utils.ts';

/** The parameters that define a diff. A missing start snapshot means that the user has not computed a diff yet. */
export const DIFF_SEARCH_SCHEMA = searchObject({
	from: v.optional(SNAPSHOT_REF),
	to: v.optional(SNAPSHOT_REF),
	group: v.optional(v.string()),
	showMerged: v.optional(v.boolean(), false)
});

/** The parameters that all diff views share. */
export const COMMON_DIFF_SEARCH_SCHEMA = searchObject({
	...ITEM_FILTER_SEARCH_SCHEMA.entries,
	...DIFF_SEARCH_SCHEMA.entries
});
