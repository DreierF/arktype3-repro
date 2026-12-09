import { defineView } from '../base/defineView.ts';
import { loader028 } from '../loaders/loader028.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	section: v.optional(v.string())
});

/** The similar view of the reports section. */
export const Route = defineView({
	path: '/reports/similar',
	view: () => import('../app/views/View028.ts'),
	searchSchema,
	loader: loader028
});
