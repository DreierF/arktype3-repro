import { c0914 } from './C0914.ts';
import { c0829 } from './C0829.ts';

const LABELS = ['branch position', 'status issue', 'caption value identifier', 'event', 'location', 'update size', 'link dashboard group', 'page date', 'language', 'widget name'];

/** Page uptake index preview. */
export function c0956(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0914(label), c0829(input)].join(': ');
}
