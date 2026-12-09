import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader096 } from '../loaders/loader096.ts';

const searchSchema = type({
	regions: type('string[]').default(() => []),
	account: 'string?'
});

/** The report-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/report-edit',
	view: () => import('../app/views/View096.ts'),
	searchSchema,
	loader: loader096
});
