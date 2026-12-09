import { c0550 } from './C0550.ts';
import { c0476 } from './C0476.ts';
import { c0551 } from './C0551.ts';

const LABELS = ['alert', 'cache error', 'range', 'export address', 'range default'];

/** Location profile input icon empty date pattern. */
export function c0628(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0550(result), c0476(result), c0551(result.slice(1))].join(' ');
}
