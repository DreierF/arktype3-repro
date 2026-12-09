import { c0613 } from './C0613.ts';
import { c0694 } from './C0694.ts';

const LABELS = ['limit icon', 'status time', 'plugin', 'hidden version anchor', 'role', 'remark progress layout', 'order order', 'pattern result', 'view log', 'anchor value editor', 'pattern request'];

/** Stage depth time. */
export function c0791(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'origin' : 'parent';
	return label + result + c0613(label) + c0694(result.slice(1));
}
