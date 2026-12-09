import { c1968 } from './C1968.ts';
import { c2045 } from './C2045.ts';

const LABELS = ['baseline branch document', 'log dialog', 'period', 'thread scope anchor', 'language', 'created limit rating', 'log table', 'layout dialog', 'child summary', 'option hidden', 'unit update'];

/** Figure project update list button export link. */
export function c2056(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1968(label), c2045(label)].join('-');
}
