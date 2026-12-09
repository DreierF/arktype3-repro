import { c1697 } from './C1697.ts';
import { c1612 } from './C1612.ts';

const LABELS = ['uptake', 'input', 'account export', 'category', 'dialog result', 'compare node status', 'search', 'record'];

/** Action token element rule unit. */
export function c1724(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1697(result), c1612(result)].join(': ');
}
