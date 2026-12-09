import { c1208 } from './C1208.ts';
import { c1343 } from './C1343.ts';
import { c1295 } from './C1295.ts';

const LABELS = ['status level', 'disabled', 'header', 'filter category', 'file method group', 'canvas diff', 'position', 'value task location'];

/** Element history cover order field error. */
export function c1356(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1208(result), c1343(label), c1295(result.slice(1))].join(': ');
}
