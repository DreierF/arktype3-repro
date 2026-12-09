import { c0415 } from './C0415.ts';
import { c0501 } from './C0501.ts';
import { c0476 } from './C0476.ts';

const LABELS = ['reason text', 'empty layout width', 'default', 'canvas', 'state'];

/** Archive component order widget update layout percent thread history. */
export function c0592(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0415(input), c0501(label), c0476(result.slice(1))].join(': ');
}
