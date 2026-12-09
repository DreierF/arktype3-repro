import { c2599 } from './C2599.ts';
import { c2701 } from './C2701.ts';

const LABELS = ['snapshot', 'filter value snapshot', 'option test', 'list cache', 'child card', 'bundle', 'canvas', 'format file', 'origin disabled icon', 'health'];

/** Icon token label language preview panel source. */
export function c2764(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2599(input), c2701(result.slice(1))].join(': ');
}
