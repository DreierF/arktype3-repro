import { type } from 'arktype';

/** The segments a run view shows. */
export const SEGMENT_SCHEMA = type({
	segments: type('string[]').default(() => []),
	'all-segments': 'boolean = true'
});
