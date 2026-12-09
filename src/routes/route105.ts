import { defineView } from '../base/defineView.ts';
import { loader105 } from '../loaders/loader105.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'label-index': v.optional(v.number(), 0)
});

/** The report-print view of the planning section. */
export const Route = defineView({
	path: '/planning/report-print',
	view: () => import('../app/views/View105.ts'),
	searchSchema,
	loader: loader105
});
