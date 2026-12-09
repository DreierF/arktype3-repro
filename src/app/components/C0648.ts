import { c0599 } from './C0599.ts';

const LABELS = ['link child', 'remark widget format', 'uptake index', 'depth width album', 'anchor', 'property child filter', 'page property', 'snapshot', 'spark format', 'loading'];

/** Build event style clock section chart component alert menu. */
export function c0648(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0599(label)].join(': ');
}
