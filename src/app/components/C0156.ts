import { c0143 } from './C0143.ts';

const LABELS = ['tooltip', 'group key', 'comment', 'area build', 'percent', 'period status', 'row', 'uptake release', 'element', 'scope'];

/** Rule group badge event format. */
export function c0156(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0143(result.slice(1))].join(' ');
}
