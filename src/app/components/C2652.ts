import { c2469 } from './C2469.ts';

const LABELS = ['pattern connector area', 'added field', 'group option thread', 'connector setting range', 'spark file', 'property', 'widget address config'];

/** Remark collapse clock. */
export function c2652(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2469(input)].join('-');
}
