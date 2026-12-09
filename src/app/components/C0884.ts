import { c0852 } from './C0852.ts';
import { c0832 } from './C0832.ts';

const LABELS = ['header unit', 'module query cache', 'trend duration result', 'date account revision', 'meter', 'active'];

/** Identifier result summary period node widget spark added report. */
export function c0884(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0852(label), c0832(result)].join('-');
}
