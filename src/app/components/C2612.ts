import { c2420 } from './C2420.ts';
import { c2551 } from './C2551.ts';
import { c2537 } from './C2537.ts';

const LABELS = ['area empty token', 'view alert', 'canvas widget', 'progress'];

/** Added height spark. */
export function c2612(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2420(result), c2551(result.slice(1)), c2537(result.slice(1))].join(' ');
}
