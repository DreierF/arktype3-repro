import { c1783 } from './C1783.ts';

const LABELS = ['icon cache flag', 'figure expand loading', 'cache info', 'template channel', 'meter total', 'change setting info', 'active branch', 'section', 'health state build', 'entry diff', 'added'];

/** Table index stage issue active. */
export function c1860(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1783(result)].join('/');
}
