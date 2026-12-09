import { c0745 } from './C0745.ts';
import { c0770 } from './C0770.ts';

const LABELS = ['template', 'code', 'style', 'comment rule view'];

/** Anchor total cache trend. */
export function c0872(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0745(input), c0770(input)].join(': ');
}
