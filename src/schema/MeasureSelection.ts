import { type } from 'arktype';

/** The measures a view shows and the rating profile that rates them. */
export const MEASURE_SELECTION_SCHEMA = type({
	measures: type('string[]').default(() => []),
	'rating-profile': 'string?'
});
