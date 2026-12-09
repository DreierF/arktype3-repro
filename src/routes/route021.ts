import { defineView } from '../base/defineView.ts';
import { loader021 } from '../loaders/loader021.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	goal: v.optional(v.string()),
	variant: v.optional(v.string()),
	'show-feature': v.optional(v.boolean(), false)
});

/** The overview view of the reports section. */
export const Route = defineView({
	path: '/reports/overview',
	view: () => import('../app/views/View021.ts'),
	searchSchema,
	loader: loader021,
	storedSearchParams: ['show-feature']
});
