import { c2900 } from './C2900.ts';
import { c2788 } from './C2788.ts';
import { c2835 } from './C2835.ts';

const LABELS = ['name duration', 'style', 'change', 'active layout template', 'level badge', 'content action state', 'dependency', 'history node release'];

/** Page icon context file report file. */
export function c2932(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2900(input), c2788(label), c2835(result)].join('-');
}
