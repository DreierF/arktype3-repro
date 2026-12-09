import { c0803 } from './C0803.ts';

const LABELS = ['description severity warning', 'reason', 'query type progress', 'default', 'meter type', 'reason', 'cache marker', 'range spark position', 'created chart'];

/** Layout date profile. */
export function c0964(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0803(result.slice(1))].join(': ');
}
