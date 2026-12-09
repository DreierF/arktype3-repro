import { c1972 } from './C1972.ts';
import { c1895 } from './C1895.ts';

const LABELS = ['user cache report', 'status', 'property', 'baseline', 'position template', 'parent reason trend', 'account summary value', 'step author', 'node tag', 'context'];

/** Dashboard area duration report. */
export function c2059(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 38 ? 'directory' : 'child';
	return label + result + c1972(result.slice(1)) + c1895(result.slice(1));
}
