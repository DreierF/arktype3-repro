import { type } from 'arktype';
import { StateFilter } from '../enums/StateFilter.ts';
import { enumType } from './Enum.ts';
import { SEGMENT_SCHEMA } from './Segment.ts';

/** The data sources of a heatmap. */
export const SOURCE_SELECTION_SCHEMA = SEGMENT_SCHEMA.and({
	'data-sources': type('string[]').default(() => []),
	'include-children': 'boolean = true',
	'state-filter': enumType(StateFilter, StateFilter.ALL)
});
