import { defineView } from '../base/defineView.ts';
import { loader022 } from '../loaders/loader022.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'check-index': v.optional(v.number()),
	'show-channel': v.optional(v.boolean(), false),
	widget: v.optional(v.string()),
	channels: v.optional(v.array(v.string()), () => [])
});

/** The duplicates view of the reports section. */
export const Route = defineView({
	path: '/reports/duplicates',
	view: () => import('../app/views/View022.ts'),
	searchSchema,
	loader: loader022,
	storedSearchParams: ['show-channel']
});
