import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader022 } from '../loaders/loader022.ts';

const searchSchema = type({
	'check-index': 'number?',
	'show-channel': 'boolean = false',
	widget: 'string?',
	channels: type('string[]').default(() => [])
});

/** The duplicates view of the reports section. */
export const Route = defineView({
	path: '/reports/duplicates',
	view: () => import('../app/views/View022.ts'),
	searchSchema,
	loader: loader022,
	storedSearchParams: ['show-channel']
});
