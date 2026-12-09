import { SortOrder } from '../enums/SortOrder.ts';
import { SNAPSHOT_SCHEMA } from './Snapshot.ts';
import { enumType } from './Enum.ts';
import { MEASURE_SELECTION_SCHEMA } from './MeasureSelection.ts';
import { TIME_POINT } from './TimePoint.ts';

/** The parameters of the measure table views. */
export const MEASURE_TABLE_SEARCH_SCHEMA = SNAPSHOT_SCHEMA.and(MEASURE_SELECTION_SCHEMA).and({
	trend: 'boolean = false',
	'show-all-measures': 'boolean = false',
	'sort-column': 'string?',
	'sort-order': enumType(SortOrder, SortOrder.DESCENDING),
	'show-tree': 'boolean = true',
	baseline: TIME_POINT.optional()
});
