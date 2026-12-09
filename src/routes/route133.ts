import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader133 } from '../loaders/loader133.ts';
import { enumType } from '../schema/Enum.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	element: v.optional(v.string()),
	'check-order': enumType(SortOrder, SortOrder.DESCENDING),
	owner: v.optional(v.string()),
	session: v.optional(v.string()),
	source: v.optional(v.string()),
	outline: v.optional(v.string()),
	'show-owner': v.optional(v.boolean(), false),
	'element-mode': v.optional(v.picklist(['table', 'chart', 'map']), 'table')
});

/** The access-keys view of the user section. */
export const Route = defineView({
	path: '/user/access-keys',
	view: () => import('../app/views/View133.ts'),
	searchSchema,
	loader: loader133,
	storedSearchParams: ['show-owner']
});
