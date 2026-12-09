import { c0460 } from './C0460.ts';

const LABELS = ['cache review canvas', 'node', 'duration tooltip code', 'document origin uptake', 'folder session', 'marker party channel', 'marker dashboard', 'note rule', 'summary record connector'];

/** Description layout server detail party mode height remark report. */
export function c0508(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0460(input)].join('-');
}
