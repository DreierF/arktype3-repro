import * as v from 'valibot';
import { searchObject } from './utils.ts';

/** The segments a run view shows. */
export const SEGMENT_SCHEMA = searchObject({
	segments: v.optional(v.array(v.string()), () => []),
	'all-segments': v.optional(v.boolean(), true)
});
