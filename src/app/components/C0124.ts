import { c0100 } from './C0100.ts';

const LABELS = ['percent report', 'page plugin area', 'party setting source', 'rating progress stage', 'caption', 'mode', 'toggle', 'category token', 'folder connector', 'total check title', 'component bundle'];

/** Cache limit reason remark unit mode clock property user. */
export function c0124(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0100(result.slice(1))].join('-');
}
