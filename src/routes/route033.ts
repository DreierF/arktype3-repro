import { defineView } from '../base/defineView.ts';
import { loader033 } from '../loaders/loader033.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	widget: v.optional(v.string()),
	'show-report': v.optional(v.boolean(), false)
});

/** The show view of the boards section. */
export const Route = defineView({
	path: '/boards/show',
	view: () => import('../app/views/View033.ts'),
	searchSchema,
	loader: loader033,
	storedSearchParams: ['show-report']
});
