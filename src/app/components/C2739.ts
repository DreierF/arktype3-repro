import { c2695 } from './C2695.ts';
import { c2689 } from './C2689.ts';

const LABELS = ['anchor', 'element', 'connector', 'item', 'version target selection'];

/** Width asset history. */
export function c2739(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'index' : 'element';
	return label + result + c2695(result) + c2689(input);
}
