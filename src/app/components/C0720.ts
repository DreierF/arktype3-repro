import { c0638 } from './C0638.ts';

const LABELS = ['party created', 'row property element', 'toggle default', 'target key', 'hidden model', 'summary', 'created parent', 'model'];

/** Clock expand table style collapse field error check thread. */
export function c0720(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0638(input)].join('-');
}
