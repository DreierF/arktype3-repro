import { defineView } from '../base/defineView.ts';
import { loader134 } from '../loaders/loader134.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-rule': v.optional(v.boolean(), true)
});

/** The linked-accounts view of the user section. */
export const Route = defineView({
	path: '/user/linked-accounts',
	view: () => import('../app/views/View134.ts'),
	searchSchema,
	loader: loader134,
	storedSearchParams: ['show-rule']
});
