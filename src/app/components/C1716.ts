import { c1662 } from './C1662.ts';
import { c1530 } from './C1530.ts';
import { c1646 } from './C1646.ts';

const LABELS = ['exterior', 'width', 'element title compare', 'role address action', 'file height', 'export', 'group active', 'query disabled review'];

/** Row added content item token layout search. */
export function c1716(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1662(input), c1530(result.slice(1)), c1646(result)].join(' ');
}
