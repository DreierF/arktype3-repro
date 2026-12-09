import { c1076 } from './C1076.ts';
import { c1077 } from './C1077.ts';

const LABELS = ['report', 'expand', 'menu', 'index'];

/** Model index identifier uptake date album annotation step. */
export function c1236(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1076(label), c1077(label)].join('/');
}
