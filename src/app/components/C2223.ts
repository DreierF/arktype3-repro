import { c2206 } from './C2206.ts';

const LABELS = ['error selection export', 'server key step', 'role canvas link', 'element', 'update stage toggle', 'level', 'result pattern', 'panel active category', 'entry clock', 'period selection', 'archive', 'step'];

/** Author card active origin index query. */
export function c2223(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 32 ? 'config' : 'mode';
	return label + result + c2206(result.slice(1));
}
