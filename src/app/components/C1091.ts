import { c0907 } from './C0907.ts';
import { c0929 } from './C0929.ts';

const LABELS = ['result anchor', 'header', 'location code group', 'target', 'key', 'request hidden type', 'query', 'cache'];

/** Sort view default preview menu module user role order. */
export function c1091(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'width' : 'author';
	return label + result + c0907(result.slice(1)) + c0929(result);
}
