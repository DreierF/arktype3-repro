import { c2524 } from './C2524.ts';

const LABELS = ['owner', 'reason marker', 'category comment', 'stage role', 'figure event disabled', 'detail', 'line button', 'release icon', 'identifier rating value', 'disabled meter property', 'chart branch view'];

/** Depth loading total language chart stage context unit warning. */
export function c2648(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2524(label)].join('-');
}
