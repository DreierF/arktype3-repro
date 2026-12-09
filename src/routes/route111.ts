import { defineView } from '../base/defineView.ts';
import { loader111 } from '../loaders/loader111.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	provider: v.optional(v.string())
});

/** The config-log view of the system section. */
export const Route = defineView({
	path: '/system/config-log',
	view: () => import('../app/views/View111.ts'),
	searchSchema,
	loader: loader111
});
