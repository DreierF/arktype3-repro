import { c2484 } from './C2484.ts';
import { c2505 } from './C2505.ts';
import { c2488 } from './C2488.ts';

const LABELS = ['context', 'album connector', 'marker', 'info row', 'tooltip'];

/** Path created total remark table dialog row account. */
export function c2552(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2484(result.slice(1)), c2505(result), c2488(input)].join(': ');
}
