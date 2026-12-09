import { c1689 } from './C1689.ts';

const LABELS = ['key', 'hidden', 'field description server', 'channel icon', 'text log', 'widget range list', 'tree preview format'];

/** Anchor canvas code. */
export function c1832(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1689(result.slice(1))].join(': ');
}
