import { defineView } from '../base/defineView.ts';
import { loader014 } from '../loaders/loader014.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-focus': v.optional(v.boolean(), false)
});

/** The backup-status view of the admin section. */
export const Route = defineView({
	path: '/admin/backup-status',
	view: () => import('../app/views/View014.ts'),
	searchSchema,
	loader: loader014,
	storedSearchParams: ['show-focus']
});
