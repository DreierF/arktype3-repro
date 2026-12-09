import { c0541 } from './C0541.ts';
import { c0466 } from './C0466.ts';

const LABELS = ['context width', 'progress check bundle', 'size height card', 'table change file', 'default exterior rule', 'release uptake', 'duration parent', 'card filter score', 'change snapshot active'];

/** Caption clock score user. */
export function c0559(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 12 ? 'total' : 'comment';
	return label + result + c0541(label) + c0466(result.slice(1));
}
