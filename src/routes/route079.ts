import { defineView } from '../base/defineView.ts';
import { loader079 } from '../loaders/loader079.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	origin: v.optional(v.string()),
	'show-variant': v.optional(v.boolean(), false),
	'profile-mode': v.optional(v.picklist(['table', 'chart', 'map']), 'table')
});

/** The ratings view of the workspace section. */
export const Route = defineView({
	path: '/workspace/ratings',
	view: () => import('../app/views/View079.ts'),
	searchSchema,
	loader: loader079,
	storedSearchParams: ['show-variant']
});
