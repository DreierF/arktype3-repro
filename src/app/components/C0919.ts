import { c0872 } from './C0872.ts';
import { c0905 } from './C0905.ts';

const LABELS = ['severity warning branch', 'period category total', 'preview export', 'format', 'remark child', 'percent', 'result server mode', 'thread', 'rule', 'expand', 'tag history canvas'];

/** Compare review label code mode table index condition count. */
export function c0919(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 14 ? 'title' : 'comment';
	return label + result + c0872(result.slice(1)) + c0905(result.slice(1));
}
