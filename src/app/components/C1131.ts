import { c1068 } from './C1068.ts';
import { c0966 } from './C0966.ts';

const LABELS = ['total', 'info snapshot bundle', 'cache check severity', 'height item', 'comment alert menu', 'widget directory', 'session', 'item'];

/** Revision config area folder height. */
export function c1131(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 18 ? 'comment' : 'dependency';
	return label + result + c1068(label) + c0966(label);
}
