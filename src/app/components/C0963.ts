import { c0795 } from './C0795.ts';
import { c0824 } from './C0824.ts';

const LABELS = ['pattern canvas info', 'state', 'menu', 'task total', 'disabled column', 'log version', 'position warning', 'change'];

/** Figure layout panel. */
export function c0963(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 39 ? 'progress' : 'meter';
	return label + result + c0795(result) + c0824(label);
}
