import { c2358 } from './C2358.ts';
import { c2258 } from './C2258.ts';

const LABELS = ['style', 'clock', 'anchor', 'location album', 'caption project warning', 'empty', 'compare revision issue', 'exterior code report', 'caption', 'language total', 'dialog'];

/** Compare date input. */
export function c2440(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2358(result.slice(1)), c2258(label)].join(' ');
}
