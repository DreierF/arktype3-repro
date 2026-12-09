import { c1302 } from './C1302.ts';
import { c1349 } from './C1349.ts';
import { c1256 } from './C1256.ts';

const LABELS = ['count', 'tooltip type flag', 'level', 'address revision'];

/** Language baseline pattern input origin. */
export function c1436(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1302(input), c1349(input), c1256(result)].join(' ');
}
