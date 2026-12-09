import { defineView } from '../base/defineView.ts';
import { loader115 } from '../loaders/loader115.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	elements: v.optional(v.array(v.string()), () => [])
});

/** The event-log view of the system section. */
export const Route = defineView({
	path: '/system/event-log',
	view: () => import('../app/views/View115.ts'),
	searchSchema,
	loader: loader115
});
