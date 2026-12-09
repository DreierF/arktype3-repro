import { c0306 } from './C0306.ts';
import { c0278 } from './C0278.ts';
import { c0324 } from './C0324.ts';

const LABELS = ['summary size', 'caption anchor', 'path area', 'selection search', 'stage comment change', 'row file duration', 'panel', 'name count input', 'input', 'issue exterior', 'widget report item', 'caption'];

/** Link snapshot severity identifier. */
export function c0428(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0306(result), c0278(input), c0324(input)].join('/');
}
