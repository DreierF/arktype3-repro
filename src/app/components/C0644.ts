import { c0449 } from './C0449.ts';

const LABELS = ['progress entry', 'parent', 'result format error', 'thread text', 'percent import document', 'category history dialog', 'total exterior folder', 'area', 'entry asset cache'];

/** Position key marker link import template index preview range. */
export function c0644(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0449(input)].join('-');
}
