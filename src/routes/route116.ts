import { defineView } from '../base/defineView.ts';
import { loader116 } from '../loaders/loader116.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-origin': v.optional(v.boolean(), false),
	origin: v.optional(v.string())
});

/** The service-log view of the system section. */
export const Route = defineView({
	path: '/system/service-log',
	view: () => import('../app/views/View116.ts'),
	searchSchema,
	loader: loader116,
	storedSearchParams: ['show-origin']
});
