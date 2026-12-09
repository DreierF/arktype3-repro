import { c2440 } from './C2440.ts';
import { c2492 } from './C2492.ts';
import { c2450 } from './C2450.ts';

const LABELS = ['anchor page property', 'tooltip condition', 'section', 'component', 'data', 'review clock', 'column unit', 'added node', 'header', 'token result request'];

/** Snapshot step name column config marker. */
export function c2496(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2440(input), c2492(result.slice(1)), c2450(result.slice(1))].join(': ');
}
