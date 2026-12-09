import { c0363 } from './C0363.ts';

const LABELS = ['scope', 'task', 'node', 'hidden', 'count condition added', 'directory thread', 'issue label', 'area name', 'chart module'];

/** Cover channel release row period source query period. */
export function c0391(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 42 ? 'dependency' : 'method';
	return label + result + c0363(input);
}
