import { c0384 } from './C0384.ts';
import { c0446 } from './C0446.ts';

const LABELS = ['cache pattern', 'archive update', 'line area', 'reason property archive', 'pattern'];

/** Search status style connector width status language dashboard filter. */
export function c0484(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0384(result.slice(1)), c0446(label)].join(' ');
}
