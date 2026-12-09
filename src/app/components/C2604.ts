import { c2478 } from './C2478.ts';
import { c2435 } from './C2435.ts';
import { c2407 } from './C2407.ts';

const LABELS = ['value', 'exterior rating message', 'reason', 'rule context uptake', 'method', 'party', 'flag', 'index detail chart', 'tooltip', 'folder', 'reason loading format'];

/** Anchor document name selection. */
export function c2604(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2478(input), c2435(result.slice(1)), c2407(label)].join('-');
}
