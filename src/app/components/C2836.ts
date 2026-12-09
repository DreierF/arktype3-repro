import { c2803 } from './C2803.ts';
import { c2775 } from './C2775.ts';
import { c2704 } from './C2704.ts';

const LABELS = ['child', 'release', 'identifier', 'step unit', 'element alert', 'style', 'test index account', 'user percent', 'channel table node', 'entry', 'figure', 'link'];

/** Sort tree hidden. */
export function c2836(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2803(input), c2775(result), c2704(input)].join(': ');
}
