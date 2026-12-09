import { c2448 } from './C2448.ts';
import { c2574 } from './C2574.ts';

const LABELS = ['baseline query report', 'connector build setting', 'diff layout range', 'key', 'progress icon context', 'address issue', 'tooltip description', 'button widget author', 'reason marker'];

/** Key scope editor progress value method. */
export function c2636(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2448(result), c2574(input)].join('/');
}
