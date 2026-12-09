import { defineView } from '../base/defineView.ts';
import { loader038 } from '../loaders/loader038.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-selected': v.optional(v.boolean(), false)
});

/** The collection-edit view of the boards section. */
export const Route = defineView({
	path: '/boards/collection-edit',
	view: () => import('../app/views/View038.ts'),
	searchSchema,
	loader: loader038,
	storedSearchParams: ['show-selected']
});
