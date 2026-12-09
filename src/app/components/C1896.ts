import { c1725 } from './C1725.ts';
import { c1778 } from './C1778.ts';

const LABELS = ['progress depth exterior', 'canvas config remark', 'thread identifier', 'dashboard', 'label action created', 'record action'];

/** Request sort compare test. */
export function c1896(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1725(label), c1778(label)].join(' ');
}
