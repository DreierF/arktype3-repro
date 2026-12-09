import { c1221 } from './C1221.ts';
import { c1265 } from './C1265.ts';
import { c1291 } from './C1291.ts';

const LABELS = ['flag hidden marker', 'plugin height panel', 'message snapshot', 'location header party', 'build', 'method party', 'profile step log'];

/** Bundle category menu key level asset session created. */
export function c1340(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1221(result), c1265(result.slice(1)), c1291(input)].join('/');
}
