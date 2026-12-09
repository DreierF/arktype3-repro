import { c2212 } from './C2212.ts';
import { c2283 } from './C2283.ts';
import { c2181 } from './C2181.ts';

const LABELS = ['item thread', 'review', 'warning meter dependency', 'parent target row', 'module path search', 'menu'];

/** Section period action. */
export function c2315(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 32 ? 'update' : 'folder';
	return label + result + c2212(input) + c2283(result) + c2181(label);
}
