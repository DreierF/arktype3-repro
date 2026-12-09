import { defineView } from '../base/defineView.ts';
import { loader128 } from '../loaders/loader128.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'rule-mode': v.optional(v.picklist(['overview', 'details', 'history']), 'overview'),
	'show-profile': v.optional(v.boolean(), false),
	release: v.optional(v.string()),
	'show-check': v.optional(v.boolean(), false),
	section: v.optional(v.string()),
	'show-rule': v.optional(v.boolean(), false),
	'channel-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all'),
	account: v.optional(v.string())
});

/** The edit view of the user section. */
export const Route = defineView({
	path: '/user/edit',
	view: () => import('../app/views/View128.ts'),
	searchSchema,
	loader: loader128,
	storedSearchParams: ['show-profile', 'show-check', 'show-rule']
});
