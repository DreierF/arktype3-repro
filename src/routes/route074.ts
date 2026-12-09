import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader074 } from '../loaders/loader074.ts';

const searchSchema = type({
	node: "string = ''"
});

/** The measure-description-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/measure-description-edit',
	view: () => import('../app/views/View074.ts'),
	searchSchema,
	loader: loader074
});
