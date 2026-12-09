import { c0000 } from './C0000.ts';

const LABELS = ['pattern', 'diff', 'button channel', 'stage', 'comment', 'input entry area', 'progress request', 'parent', 'chart setting annotation'];

/** Level hidden result. */
export function c0036(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(input)].join('-');
}
