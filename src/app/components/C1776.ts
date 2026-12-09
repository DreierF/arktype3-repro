import { c1608 } from './C1608.ts';
import { c1751 } from './C1751.ts';

const LABELS = ['user info filter', 'percent scope canvas', 'asset origin history', 'node review', 'status alert'];

/** User account setting value group menu origin. */
export function c1776(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1608(label), c1751(label)].join(': ');
}
