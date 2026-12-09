import { c2028 } from './C2028.ts';
import { c2045 } from './C2045.ts';

const LABELS = ['node', 'mode condition', 'task', 'channel origin duration', 'exterior', 'editor card', 'menu album archive', 'severity depth revision', 'disabled module dashboard'];

/** Disabled added percent snapshot. */
export function c2212(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2028(input), c2045(label)].join(': ');
}
