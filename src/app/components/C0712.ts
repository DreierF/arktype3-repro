import { c0673 } from './C0673.ts';

const LABELS = ['compare', 'stage', 'index progress', 'field pattern reason', 'field percent', 'item remark author', 'channel release summary', 'report unit property', 'warning', 'button date message', 'description log', 'element meter position'];

/** Token compare period account account. */
export function c0712(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0673(input)].join('/');
}
