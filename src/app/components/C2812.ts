import { c2738 } from './C2738.ts';
import { c2627 } from './C2627.ts';

const LABELS = ['setting button revision', 'change', 'session record version', 'history default'];

/** Role export progress date archive link. */
export function c2812(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2738(result), c2627(result.slice(1))].join('-');
}
