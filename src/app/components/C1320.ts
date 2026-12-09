import { c1172 } from './C1172.ts';

const LABELS = ['language stage', 'period category', 'entry limit page', 'tooltip author source', 'filter', 'section percent address', 'cover mode', 'entry element release', 'token index height'];

/** Remark summary link author request. */
export function c1320(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1172(label)].join('-');
}
