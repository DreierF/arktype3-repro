import { defineView } from '../base/defineView.ts';
import { loader024 } from '../loaders/loader024.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-legend': v.optional(v.boolean(), false)
});

/** The licenses view of the reports section. */
export const Route = defineView({
	path: '/reports/licenses',
	view: () => import('../app/views/View024.ts'),
	searchSchema,
	loader: loader024,
	storedSearchParams: ['show-legend']
});
