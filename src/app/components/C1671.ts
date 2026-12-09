import { c1496 } from './C1496.ts';

const LABELS = ['file property address', 'header trend exterior', 'toggle cache file', 'build', 'order snapshot section', 'task', 'channel editor count', 'expand setting'];

/** Task data filter group. */
export function c1671(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'marker' : 'account';
	return label + result + c1496(input);
}
