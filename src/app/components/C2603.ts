import { c2474 } from './C2474.ts';
import { c2531 } from './C2531.ts';

const LABELS = ['card', 'annotation area', 'style location badge', 'context module', 'summary input tooltip', 'source channel', 'revision child test', 'disabled text'];

/** Role annotation channel range remark hidden entry. */
export function c2603(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 21 ? 'section' : 'rating';
	return label + result + c2474(input) + c2531(label);
}
