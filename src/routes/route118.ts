import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader118 } from '../loaders/loader118.ts';
import { enumType } from '../schema/Enum.ts';
import { SORT_ORDER_NAMES } from '../schema/EnumNames.ts';

const searchSchema = type({
	chart: 'string?',
	variant: "string = ''",
	'selected-order': enumType(SORT_ORDER_NAMES, 'DESCENDING'),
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
