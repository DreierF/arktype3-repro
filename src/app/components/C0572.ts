import { c0460 } from './C0460.ts';
import { c0400 } from './C0400.ts';
import { c0477 } from './C0477.ts';

const LABELS = ['table', 'report', 'config group toggle', 'rating property'];

/** Album selection baseline card content anchor marker disabled item. */
export function c0572(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0460(result), c0400(result.slice(1)), c0477(result.slice(1))].join('/');
}
