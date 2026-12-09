import { c1874 } from './C1874.ts';
import { c1755 } from './C1755.ts';

const LABELS = ['column column', 'dependency comment created', 'type', 'exterior', 'input description', 'condition issue asset'];

/** Button log spark tag value method width target area. */
export function c1880(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1874(result), c1755(result)].join(': ');
}
