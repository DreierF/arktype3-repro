import { c2533 } from './C2533.ts';

const LABELS = ['revision button', 'stage branch', 'album path step', 'request order', 'table detail figure', 'report', 'expand', 'code'];

/** Meter total document value. */
export function c2672(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2533(label)].join(': ');
}
