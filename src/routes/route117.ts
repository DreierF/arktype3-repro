import { defineView } from '../base/defineView.ts';
import { loader117 } from '../loaders/loader117.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'account-index': v.optional(v.number(), 0)
});

/** The worker-log view of the system section. */
export const Route = defineView({
	path: '/system/worker-log',
	view: () => import('../app/views/View117.ts'),
	searchSchema,
	loader: loader117
});
