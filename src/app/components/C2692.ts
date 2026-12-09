import { c2523 } from './C2523.ts';
import { c2579 } from './C2579.ts';

const LABELS = ['property branch', 'total check task', 'revision pattern', 'token', 'result parent button', 'list text'];

/** Selection template check plugin. */
export function c2692(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2523(result.slice(1)), c2579(result.slice(1))].join(': ');
}
