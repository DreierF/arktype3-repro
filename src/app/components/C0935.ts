import { c0847 } from './C0847.ts';
import { c0797 } from './C0797.ts';

const LABELS = ['figure', 'table import format', 'issue annotation method', 'link project', 'date info entry', 'thread clock', 'child', 'origin export element', 'anchor pattern', 'connector'];

/** User child scope. */
export function c0935(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 26 ? 'connector' : 'step';
	return label + result + c0847(input) + c0797(result.slice(1));
}
