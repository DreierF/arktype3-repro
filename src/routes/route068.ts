import { defineView } from '../base/defineView.ts';
import { loader068 } from '../loaders/loader068.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	owner: v.optional(v.string())
});

/** The event-tree view of the workspace section. */
export const Route = defineView({
	path: '/workspace/event-tree',
	view: () => import('../app/views/View068.ts'),
	searchSchema,
	loader: loader068
});
