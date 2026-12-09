import { c1911 } from './C1911.ts';

const LABELS = ['text', 'rating remark empty', 'change address', 'pattern severity', 'format document group', 'note server table', 'canvas summary', 'size alert file', 'change size', 'total'];

/** Data time input property layout data mode tree. */
export function c2004(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1911(label)].join(': ');
}
