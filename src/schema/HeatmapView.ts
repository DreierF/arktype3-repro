import { type } from 'arktype';
import { TIME_POINT } from './TimePoint.ts';

/** The parameters of the heatmap views. */
export const HEATMAP_VIEW_SCHEMA = type({
	baseline: TIME_POINT.optional(),
	end: TIME_POINT.optional(),
	'filter-query': 'string?',
	'cell-states': type('string[]').default(() => []),
	'hide-unchanged': 'boolean = false',
	'show-details': 'boolean = false',
	'map-mode': "'files' | 'rows' | 'cells' = 'cells'"
});
