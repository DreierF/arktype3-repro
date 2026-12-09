import { type } from 'arktype';
import { SNAPSHOT_REF } from './Snapshot.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from './ItemFilter.ts';

/** The parameters that define a diff. A missing start snapshot means that the user has not computed a diff yet. */
export const DIFF_SEARCH_SCHEMA = type({
	from: SNAPSHOT_REF.optional(),
	to: SNAPSHOT_REF.optional(),
	group: 'string?',
	showMerged: 'boolean = false'
});

/** The parameters that all diff views share. */
export const COMMON_DIFF_SEARCH_SCHEMA = ITEM_FILTER_SEARCH_SCHEMA.and(DIFF_SEARCH_SCHEMA);
