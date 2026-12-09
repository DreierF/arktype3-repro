import { c2329 } from './C2329.ts';
import { c2167 } from './C2167.ts';
import { c2158 } from './C2158.ts';

const LABELS = ['branch import import', 'dashboard search list', 'event result', 'request total'];

/** Group tag key condition format content plugin property revision. */
export function c2348(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2329(result), c2167(result.slice(1)), c2158(result)].join('/');
}
