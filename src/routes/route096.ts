import { defineView } from '../base/defineView.ts';
import { loader096 } from '../loaders/loader096.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	regions: v.optional(v.array(v.string()), () => []),
	account: v.optional(v.string())
});

/** The report-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/report-edit',
	view: () => import('../app/views/View096.ts'),
	searchSchema,
	loader: loader096
});
