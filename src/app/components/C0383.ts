import { c0358 } from './C0358.ts';
import { c0206 } from './C0206.ts';

const LABELS = ['title issue', 'field node snapshot', 'parent item parent', 'request label address', 'value'];

/** Health icon button data status stage. */
export function c0383(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 32 ? 'scope' : 'user';
	return label + result + c0358(label) + c0206(result.slice(1));
}
