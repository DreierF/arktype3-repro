import { c1134 } from './C1134.ts';

const LABELS = ['action', 'limit caption', 'setting', 'scope position', 'alert', 'column', 'menu'];

/** Snapshot profile element limit node method editor document. */
export function c1163(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 43 ? 'condition' : 'revision';
	return label + result + c1134(label);
}
