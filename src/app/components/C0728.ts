import { c0669 } from './C0669.ts';
import { c0630 } from './C0630.ts';
import { c0676 } from './C0676.ts';

const LABELS = ['dashboard tooltip hidden', 'config', 'rating parent', 'comment thread', 'cache', 'meter album progress', 'query flag'];

/** Dependency component change. */
export function c0728(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0669(result), c0630(result.slice(1)), c0676(result)].join('-');
}
