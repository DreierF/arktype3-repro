import { defineView } from '../base/defineView.ts';
import { loader114 } from '../loaders/loader114.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'chart-index': v.optional(v.number(), 0),
	region: v.optional(v.string()),
	column: v.optional(v.string(), ''),
	profile: v.optional(v.string()),
	entry: v.optional(v.string()),
	snapshot: v.optional(v.string())
});

/** The import-log view of the system section. */
export const Route = defineView({
	path: '/system/import-log',
	view: () => import('../app/views/View114.ts'),
	searchSchema,
	loader: loader114
});
