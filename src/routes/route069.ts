import { defineView } from '../base/defineView.ts';
import { loader069 } from '../loaders/loader069.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-feature': v.optional(v.boolean(), false)
});

/** The connectors view of the workspace section. */
export const Route = defineView({
	path: '/workspace/connectors',
	view: () => import('../app/views/View069.ts'),
	searchSchema,
	loader: loader069,
	storedSearchParams: ['show-feature']
});
