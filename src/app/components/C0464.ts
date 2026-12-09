import { c0376 } from './C0376.ts';
import { c0311 } from './C0311.ts';
import { c0426 } from './C0426.ts';

const LABELS = ['loading', 'change', 'scope', 'input date level', 'caption channel', 'token'];

/** Depth task height action order card. */
export function c0464(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0376(result.slice(1)), c0311(input), c0426(label)].join(': ');
}
