import { c0279 } from './C0279.ts';
import { c0190 } from './C0190.ts';
import { c0277 } from './C0277.ts';

const LABELS = ['column time document', 'diff cover', 'percent snapshot', 'export', 'action baseline', 'style result list', 'chart task', 'server selection'];

/** Menu duration status note marker diff update source. */
export function c0323(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'snapshot' : 'group';
	return label + result + c0279(input) + c0190(input) + c0277(result.slice(1));
}
