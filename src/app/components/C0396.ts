import { c0358 } from './C0358.ts';

const LABELS = ['duration check', 'tag summary', 'sort tree info', 'record collapse', 'dashboard message language', 'language disabled request'];

/** Source width meter menu note empty. */
export function c0396(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0358(result)].join(': ');
}
