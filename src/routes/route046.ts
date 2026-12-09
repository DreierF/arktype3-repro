import { defineView } from '../base/defineView.ts';
import { loader046 } from '../loaders/loader046.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { SEGMENT_SCHEMA } from '../schema/Segment.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA.and(SEGMENT_SCHEMA);

/** The runs view of the diff section. */
export const Route = defineView({
	path: '/diff/runs',
	view: () => import('../app/views/View046.ts'),
	searchSchema,
	loader: loader046,
	storedSearchParams: getSchemaKeys(searchSchema)
});
