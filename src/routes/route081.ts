import { defineView } from '../base/defineView.ts';
import { loader081 } from '../loaders/loader081.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	selecteds: v.optional(v.array(v.string()), () => [])
});

/** The rollbacks view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rollbacks',
	view: () => import('../app/views/View081.ts'),
	searchSchema,
	loader: loader081
});
