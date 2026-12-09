import { c0885 } from './C0885.ts';
import { c0985 } from './C0985.ts';
import { c0851 } from './C0851.ts';

const LABELS = ['directory', 'health version loading', 'origin exterior', 'model identifier', 'rating name', 'added height description', 'depth cache export', 'item expand'];

/** Key file active tooltip node selection. */
export function c1004(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0885(result.slice(1)), c0985(result), c0851(input)].join('/');
}
