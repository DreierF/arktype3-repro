import { c0112 } from './C0112.ts';

const LABELS = ['canvas row state', 'key text', 'widget', 'mode marker setting', 'parent remark method', 'target', 'canvas content'];

/** Style file check added channel. */
export function c0148(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0112(result.slice(1))].join('-');
}
