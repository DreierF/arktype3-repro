import * as v from 'valibot';
import { searchObject } from './utils.ts';

/** The measures a view shows and the rating profile that rates them. */
export const MEASURE_SELECTION_SCHEMA = searchObject({
	measures: v.optional(v.array(v.string()), () => []),
	'rating-profile': v.optional(v.string())
});
