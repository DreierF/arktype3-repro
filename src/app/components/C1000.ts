import { c0909 } from './C0909.ts';

const LABELS = ['disabled tag tooltip', 'thread health', 'role rule', 'panel module', 'compare connector', 'size value icon', 'range', 'result', 'tag element', 'identifier', 'remark', 'source baseline clock'];

/** Link revision empty step user account change file. */
export function c1000(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0909(result.slice(1))].join('-');
}
