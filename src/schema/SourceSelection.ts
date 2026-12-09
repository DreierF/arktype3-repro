import { type } from 'arktype';
import { STATE_FILTER_NAMES } from './EnumNames.ts';
import { enumType } from './Enum.ts';
import { SEGMENT_SCHEMA } from './Segment.ts';

/** The data sources of a heatmap. */
export const SOURCE_SELECTION_SCHEMA = SEGMENT_SCHEMA.and({
	'data-sources': type('string[]').default(() => []),
	'include-children': 'boolean = true',
	'state-filter': enumType(STATE_FILTER_NAMES, 'ALL')
});
