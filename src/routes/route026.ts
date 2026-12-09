import { defineView } from '../base/defineView.ts';
import { loader026 } from '../loaders/loader026.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'target-index': v.optional(v.number(), 0)
});

/** The strings view of the reports section. */
export const Route = defineView({
	path: '/reports/strings',
	view: () => import('../app/views/View026.ts'),
	searchSchema,
	loader: loader026
});
