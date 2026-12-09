import { c1839 } from './C1839.ts';
import { c1928 } from './C1928.ts';

const LABELS = ['period depth parent', 'plugin', 'collapse context dependency', 'percent origin origin', 'button editor', 'method author', 'code'];

/** Task time limit report style group. */
export function c1971(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'selection' : 'author';
	return label + result + c1839(input) + c1928(result.slice(1));
}
