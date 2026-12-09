import { c2298 } from './C2298.ts';
import { c2346 } from './C2346.ts';
import { c2277 } from './C2277.ts';

const LABELS = ['stage added scope', 'test message', 'thread description', 'mode added spark', 'setting', 'rating', 'stage time label', 'connector', 'info review'];

/** Cache loading filter note state uptake type icon. */
export function c2464(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2298(label), c2346(input), c2277(result.slice(1))].join('-');
}
