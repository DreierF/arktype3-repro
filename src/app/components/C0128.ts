import { c0118 } from './C0118.ts';
import { c0017 } from './C0017.ts';
import { c0113 } from './C0113.ts';

const LABELS = ['channel group item', 'error', 'tooltip dialog target', 'score'];

/** Release dashboard depth marker icon sort. */
export function c0128(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0118(label), c0017(result.slice(1)), c0113(label)].join('-');
}
