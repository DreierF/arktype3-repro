import { c0520 } from './C0520.ts';
import { c0599 } from './C0599.ts';
import { c0583 } from './C0583.ts';

const LABELS = ['panel', 'label export', 'title panel', 'active comment preview', 'header', 'child page task', 'server test', 'connector canvas', 'area input'];

/** Header header icon. */
export function c0639(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 36 ? 'dialog' : 'health';
	return label + result + c0520(result.slice(1)) + c0599(label) + c0583(result);
}
