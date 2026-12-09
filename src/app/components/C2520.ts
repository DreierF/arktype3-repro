import { c2416 } from './C2416.ts';
import { c2433 } from './C2433.ts';
import { c2463 } from './C2463.ts';

const LABELS = ['chart', 'limit', 'user', 'role', 'file data log', 'key', 'severity', 'button', 'empty', 'size scope config'];

/** Issue compare session percent disabled uptake album tooltip change. */
export function c2520(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2416(result.slice(1)), c2433(label), c2463(result)].join(' ');
}
