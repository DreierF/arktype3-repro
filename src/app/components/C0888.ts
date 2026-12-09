import { c0787 } from './C0787.ts';

const LABELS = ['count component hidden', 'description field', 'branch', 'issue'];

/** Account archive template rule toggle tag button. */
export function c0888(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0787(result)].join('-');
}
