import { c0616 } from './C0616.ts';
import { c0577 } from './C0577.ts';
import { c0660 } from './C0660.ts';

const LABELS = ['type change comment', 'description', 'compare', 'score', 'thread property history', 'marker baseline', 'canvas', 'snapshot percent', 'key', 'dialog created'];

/** Selection list result template menu size. */
export function c0735(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'model' : 'token';
	return label + result + c0616(result.slice(1)) + c0577(label) + c0660(result);
}
