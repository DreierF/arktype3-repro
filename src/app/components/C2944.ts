import { c2915 } from './C2915.ts';

const LABELS = ['child reason', 'filter thread', 'total review hidden', 'page directory log'];

/** Export trend remark info hidden. */
export function c2944(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2915(result)].join(': ');
}
