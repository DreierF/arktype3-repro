import { c0376 } from './C0376.ts';

const LABELS = ['release', 'album', 'file pattern address', 'group', 'build key', 'loading', 'marker', 'spark path', 'item', 'category position'];

/** Setting profile log. */
export function c0564(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0376(input)].join('-');
}
