import { c1878 } from './C1878.ts';
import { c1950 } from './C1950.ts';

const LABELS = ['rule progress', 'profile data', 'scope', 'selection', 'review', 'default title', 'count', 'connector alert', 'value toggle field'];

/** Test review header empty. */
export function c1964(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1878(label), c1950(input)].join(': ');
}
