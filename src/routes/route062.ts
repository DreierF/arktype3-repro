import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader062 } from '../loaders/loader062.ts';
import { enumType } from '../schema/Enum.ts';
import { SORT_ORDER_NAMES } from '../schema/EnumNames.ts';

const searchSchema = type({
	'account-index': 'number?',
	'stage-index': 'number?',
	'detail-mode': "'files' | 'folders' | 'items' | 'events' = 'files'",
	channel: 'string?',
	'snapshot-mode': "'overview' | 'details' | 'history' = 'overview'",
	'provider-order': enumType(SORT_ORDER_NAMES, 'DESCENDING'),
	'show-label': 'boolean = false',
	'container-mode': "'files' | 'folders' | 'items' | 'events' = 'files'"
});

/** The template-compare view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-compare',
	view: () => import('../app/views/View062.ts'),
	searchSchema,
	loader: loader062,
	storedSearchParams: ['show-label']
});
