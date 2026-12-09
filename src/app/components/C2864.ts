import { c2826 } from './C2826.ts';
import { c2741 } from './C2741.ts';

const LABELS = ['default score summary', 'element added', 'widget dependency', 'pattern button group', 'token', 'error', 'tag data', 'icon', 'album session module', 'width'];

/** Request record content description album selection duration. */
export function c2864(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2826(input), c2741(input)].join('-');
}
