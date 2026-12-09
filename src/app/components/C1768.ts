import { c1663 } from './C1663.ts';

const LABELS = ['import style loading', 'check filter', 'asset identifier bundle', 'annotation trend', 'reason document', 'target import node', 'chart', 'page account diff', 'connector chart', 'header count mode', 'alert total connector', 'project review'];

/** Input state area. */
export function c1768(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1663(result.slice(1))].join(' ');
}
