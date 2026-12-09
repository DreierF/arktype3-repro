import { defineView } from '../base/defineView.ts';
import { loader112 } from '../loaders/loader112.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	mode: v.optional(v.string()),
	'show-preview': v.optional(v.boolean(), false)
});

/** The custom-log view of the system section. */
export const Route = defineView({
	path: '/system/custom-log',
	view: () => import('../app/views/View112.ts'),
	searchSchema,
	loader: loader112,
	storedSearchParams: ['show-preview']
});
