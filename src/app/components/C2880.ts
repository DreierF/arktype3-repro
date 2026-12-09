import { c2723 } from './C2723.ts';
import { c2844 } from './C2844.ts';
import { c2681 } from './C2681.ts';

const LABELS = ['label exterior', 'height default', 'label tooltip layout', 'percent', 'request', 'state location', 'search', 'position reason'];

/** Limit model module total baseline editor. */
export function c2880(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2723(result), c2844(input), c2681(input)].join('-');
}
