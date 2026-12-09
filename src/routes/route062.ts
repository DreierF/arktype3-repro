import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader062 } from '../loaders/loader062.ts';
import { enumType } from '../schema/Enum.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'account-index': v.optional(v.number()),
	'stage-index': v.optional(v.number()),
	'detail-mode': v.optional(v.picklist(['files', 'folders', 'items', 'events']), 'files'),
	channel: v.optional(v.string()),
	'snapshot-mode': v.optional(v.picklist(['overview', 'details', 'history']), 'overview'),
	'provider-order': enumType(SortOrder, SortOrder.DESCENDING),
	'show-label': v.optional(v.boolean(), false),
	'container-mode': v.optional(v.picklist(['files', 'folders', 'items', 'events']), 'files')
});

/** The template-compare view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-compare',
	view: () => import('../app/views/View062.ts'),
	searchSchema,
	loader: loader062,
	storedSearchParams: ['show-label']
});
