import { defineView } from '../base/defineView.ts';
import { loader036 } from '../loaders/loader036.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	check: v.optional(v.string()),
	'show-node': v.optional(v.boolean(), false)
});

/** The sharing view of the boards section. */
export const Route = defineView({
	path: '/boards/sharing',
	view: () => import('../app/views/View036.ts'),
	searchSchema,
	loader: loader036,
	storedSearchParams: ['show-node']
});
