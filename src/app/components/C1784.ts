import { c1707 } from './C1707.ts';
import { c1676 } from './C1676.ts';

const LABELS = ['rule hidden level', 'line', 'period time', 'preview issue album'];

/** Uptake log version album dialog order. */
export function c1784(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1707(label), c1676(result.slice(1))].join('-');
}
