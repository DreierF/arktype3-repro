import { type } from 'arktype';
import { TIME_POINT } from './TimePoint.ts';

/** The baseline that an item view compares with. */
export const BASELINE_SEARCH_SCHEMA = type({
	baseline: TIME_POINT.optional(),
	changedItems: 'boolean = false',
	changedItemsOnly: 'boolean = false'
});
