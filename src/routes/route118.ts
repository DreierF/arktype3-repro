import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader118 } from '../loaders/loader118.ts';
import { enumType } from '../schema/Enum.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	chart: v.optional(v.string()),
	variant: v.optional(v.string(), ''),
	'selected-order': enumType(SortOrder, SortOrder.DESCENDING),
	'target-index': v.optional(v.number(), 0),
	'reviewer-mode': v.optional(v.picklist(['table', 'chart', 'map']), 'table'),
	focus: v.optional(v.string(), '')
});

/** The health view of the system section. */
export const Route = defineView({
	path: '/system/health',
	view: () => import('../app/views/View118.ts'),
	searchSchema,
	loader: loader118
});
