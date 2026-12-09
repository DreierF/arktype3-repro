import { c0492 } from './C0492.ts';
import { c0526 } from './C0526.ts';

const LABELS = ['area code rating', 'total data index', 'scope address directory', 'message compare link', 'disabled', 'task', 'score', 'label dialog'];

/** Group index compare module record file condition layout period. */
export function c0664(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0492(result), c0526(result.slice(1))].join(' ');
}
