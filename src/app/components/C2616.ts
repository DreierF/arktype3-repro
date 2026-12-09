import { c2519 } from './C2519.ts';
import { c2442 } from './C2442.ts';

const LABELS = ['description check', 'line search', 'widget', 'selection component bundle', 'marker', 'folder', 'folder preview dependency', 'project', 'snapshot caption page', 'role table', 'issue table', 'archive'];

/** Scope widget marker unit method icon. */
export function c2616(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2519(result.slice(1)), c2442(input)].join('/');
}
