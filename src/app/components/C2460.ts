import { c2441 } from './C2441.ts';
import { c2331 } from './C2331.ts';

const LABELS = ['uptake message build', 'module', 'session build', 'icon icon', 'badge node exterior', 'score', 'child', 'value', 'pattern', 'stage owner project'];

/** Child height clock anchor model text text album. */
export function c2460(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2441(input), c2331(result)].join('/');
}
