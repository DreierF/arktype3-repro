import { defineView } from '../base/defineView.ts';
import { loader015 } from '../loaders/loader015.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	variants: v.optional(v.array(v.string()), () => []),
	chart: v.optional(v.string())
});

/** The instances view of the admin section. */
export const Route = defineView({
	path: '/admin/instances',
	view: () => import('../app/views/View015.ts'),
	searchSchema,
	loader: loader015
});
