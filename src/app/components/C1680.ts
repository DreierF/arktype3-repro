import { c1657 } from './C1657.ts';
import { c1539 } from './C1539.ts';
import { c1594 } from './C1594.ts';

const LABELS = ['info', 'key scope column', 'identifier', 'event baseline disabled', 'toggle', 'meter link', 'rule filter', 'created', 'value update created', 'preview channel', 'report', 'identifier review position'];

/** Unit thread line import role time score template. */
export function c1680(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1657(label), c1539(result.slice(1)), c1594(input)].join(' ');
}
