import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader133 } from '../loaders/loader133.ts';
import { enumType } from '../schema/Enum.ts';

const searchSchema = type({
	element: 'string?',
	'check-order': enumType(SortOrder, SortOrder.DESCENDING),
	owner: 'string?',
	session: 'string?',
	source: 'string?',
	outline: 'string?',
	'show-owner': 'boolean = false',
	'element-mode': "'table' | 'chart' | 'map' = 'table'"
});

/** The access-keys view of the user section. */
export const Route = defineView({
	path: '/user/access-keys',
	view: () => import('../app/views/View133.ts'),
	searchSchema,
	loader: loader133,
	storedSearchParams: ['show-owner']
});
