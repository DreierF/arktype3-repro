import { c0759 } from './C0759.ts';

const LABELS = ['change trend section', 'document', 'alert button preview', 'summary', 'baseline build', 'section', 'preview state', 'created parent diff', 'context message rating', 'dashboard name'];

/** Plugin code toggle. */
export function c0812(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0759(result.slice(1))].join('-');
}
