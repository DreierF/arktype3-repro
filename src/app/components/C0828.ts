import { c0812 } from './C0812.ts';

const LABELS = ['element', 'created exterior change', 'rule build', 'icon method', 'party property', 'template list data', 'card step tag'];

/** Bundle language comment filter. */
export function c0828(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0812(input)].join('-');
}
