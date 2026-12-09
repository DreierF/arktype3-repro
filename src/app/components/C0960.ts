import { c0912 } from './C0912.ts';
import { c0877 } from './C0877.ts';

const LABELS = ['group message', 'identifier column', 'loading', 'progress'];

/** Button state request. */
export function c0960(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0912(result.slice(1)), c0877(result)].join(': ');
}
