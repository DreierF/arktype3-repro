import { defineView } from '../base/defineView.ts';
import { loader103 } from '../loaders/loader103.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	channel: v.optional(v.string()),
	focus: v.optional(v.string())
});

/** The task-view view of the planning section. */
export const Route = defineView({
	path: '/planning/task-view',
	view: () => import('../app/views/View103.ts'),
	searchSchema,
	loader: loader103
});
