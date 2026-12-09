import { defineView } from '../base/defineView.ts';
import { loader099 } from '../loaders/loader099.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	snapshots: v.optional(v.array(v.string()), () => [])
});

/** The reports view of the planning section. */
export const Route = defineView({
	path: '/planning/reports',
	view: () => import('../app/views/View099.ts'),
	searchSchema,
	loader: loader099
});
