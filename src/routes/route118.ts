import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader118 } from '../loaders/loader118.ts';
import { enumType } from '../schema/Enum.ts';

const searchSchema = type({
	chart: 'string?',
	variant: "string = ''",
	'selected-order': enumType(SortOrder, SortOrder.DESCENDING),
	'target-index': 'number = 0',
	'reviewer-mode': "'table' | 'chart' | 'map' = 'table'",
	focus: "string = ''"
});

/** The health view of the system section. */
export const Route = defineView({
	path: '/system/health',
	view: () => import('../app/views/View118.ts'),
	searchSchema,
	loader: loader118
});
