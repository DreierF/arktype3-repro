import { c0000 } from './C0000.ts';

const LABELS = ['plugin history exterior', 'identifier menu', 'health hidden', 'server', 'editor', 'context', 'thread', 'user', 'request unit entry', 'health'];

/** Empty profile tree plugin link percent. */
export function c0067(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 43 ? 'anchor' : 'collapse';
	return label + result + c0000(result);
}
