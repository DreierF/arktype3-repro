import { defineView } from '../base/defineView.ts';
import { loader008 } from '../loaders/loader008.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'connector-index': v.optional(v.number(), 0),
	entry: v.optional(v.string()),
	'reviewer-index': v.optional(v.number()),
	'focus-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all'),
	'show-rule': v.optional(v.boolean(), false),
	'stage-index': v.optional(v.number(), 0),
	'show-origin': v.optional(v.boolean(), false),
	'show-connector': v.optional(v.boolean(), false)
});

/** The users view of the admin section. */
export const Route = defineView({
	path: '/admin/users',
	view: () => import('../app/views/View008.ts'),
	searchSchema,
	loader: loader008,
	storedSearchParams: ['show-rule', 'show-origin', 'show-connector']
});
