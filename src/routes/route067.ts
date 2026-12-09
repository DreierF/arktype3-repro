import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader067 } from '../loaders/loader067.ts';

const searchSchema = type({
	column: 'string?'
});

/** The presets view of the workspace section. */
export const Route = defineView({
	path: '/workspace/presets',
	view: () => import('../app/views/View067.ts'),
	searchSchema,
	loader: loader067
});
