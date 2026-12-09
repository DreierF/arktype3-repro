import { c1054 } from './C1054.ts';
import { c1090 } from './C1090.ts';
import { c0964 } from './C0964.ts';

const LABELS = ['layout', 'review', 'author comment', 'selection check', 'address', 'area header record'];

/** Note child setting snapshot connector collapse sort alert task. */
export function c1096(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1054(label), c1090(result.slice(1)), c0964(result)].join(': ');
}
