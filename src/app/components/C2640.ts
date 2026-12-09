import { c2586 } from './C2586.ts';
import { c2455 } from './C2455.ts';
import { c2573 } from './C2573.ts';

const LABELS = ['language asset hidden', 'note dashboard', 'dashboard date exterior', 'account scope'];

/** Author owner line dependency. */
export function c2640(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2586(result.slice(1)), c2455(input), c2573(input)].join('-');
}
