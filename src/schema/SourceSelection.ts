import * as v from 'valibot';
import { StateFilter } from '../enums/StateFilter.ts';
import { enumType } from './Enum.ts';
import { SEGMENT_SCHEMA } from './Segment.ts';
import { searchObject } from './utils.ts';

/** The data sources of a heatmap. */
export const SOURCE_SELECTION_SCHEMA = searchObject({
	...SEGMENT_SCHEMA.entries,
	'data-sources': v.optional(v.array(v.string()), () => []),
	'include-children': v.optional(v.boolean(), true),
	'state-filter': enumType(StateFilter, StateFilter.ALL)
});
