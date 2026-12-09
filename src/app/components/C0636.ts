import { c0612 } from './C0612.ts';
import { c0587 } from './C0587.ts';
import { c0441 } from './C0441.ts';

const LABELS = ['warning exterior severity', 'user severity', 'revision count node', 'style server', 'query'];

/** Dependency config user thread issue author. */
export function c0636(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0612(result), c0587(result), c0441(result)].join('/');
}
