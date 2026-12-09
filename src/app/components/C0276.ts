import { c0170 } from './C0170.ts';

const LABELS = ['area', 'score', 'page style added', 'branch', 'time alert', 'duration data', 'server anchor', 'score', 'compare', 'comment mode'];

/** Cache scope layout project column. */
export function c0276(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0170(input)].join(' ');
}
