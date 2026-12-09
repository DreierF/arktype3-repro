import { defineView } from '../base/defineView.ts';
import { loader025 } from '../loaders/loader025.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'item-index': v.optional(v.number()),
	legend: v.optional(v.string()),
	'section-index': v.optional(v.number())
});

/** The samples view of the reports section. */
export const Route = defineView({
	path: '/reports/samples',
	view: () => import('../app/views/View025.ts'),
	searchSchema,
	loader: loader025
});
