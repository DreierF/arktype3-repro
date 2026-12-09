import { defineView } from '../base/defineView.ts';
import { loader132 } from '../loaders/loader132.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	topic: v.optional(v.string())
});

/** The notifications view of the user section. */
export const Route = defineView({
	path: '/user/notifications',
	view: () => import('../app/views/View132.ts'),
	searchSchema,
	loader: loader132
});
