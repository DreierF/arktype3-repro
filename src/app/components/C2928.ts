import { c2807 } from './C2807.ts';
import { c2855 } from './C2855.ts';
import { c2809 } from './C2809.ts';

const LABELS = ['element dashboard', 'limit', 'area hidden entry', 'total', 'value height', 'asset', 'source', 'context', 'detail directory spark', 'chart setting date', 'value connector'];

/** Input card percent warning origin card figure. */
export function c2928(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2807(label), c2855(input), c2809(result.slice(1))].join('-');
}
