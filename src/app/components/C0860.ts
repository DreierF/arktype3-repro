import { c0818 } from './C0818.ts';

const LABELS = ['build task icon', 'target width', 'error rule', 'baseline comment property', 'cache type', 'title note', 'collapse', 'clock title', 'dependency property', 'chart'];

/** Compare state snapshot name format origin import. */
export function c0860(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0818(result.slice(1))].join('-');
}
