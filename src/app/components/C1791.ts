import { c1591 } from './C1591.ts';

const LABELS = ['status option expand', 'created action', 'message target property', 'task canvas', 'default list', 'thread album size', 'exterior data config', 'comment', 'sort stage caption'];

/** Dependency page anchor condition dependency key label card. */
export function c1791(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'item' : 'dependency';
	return label + result + c1591(label);
}
