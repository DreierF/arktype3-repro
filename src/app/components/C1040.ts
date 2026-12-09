import { c0989 } from './C0989.ts';

const LABELS = ['info language', 'document code', 'chart reason warning', 'percent severity version', 'exterior', 'remark', 'comment', 'release mode', 'party update'];

/** Count order flag check score archive. */
export function c1040(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0989(result.slice(1))].join('-');
}
