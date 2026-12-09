import { c0650 } from './C0650.ts';
import { c0656 } from './C0656.ts';
import { c0669 } from './C0669.ts';

const LABELS = ['issue alert badge', 'album view cache', 'note spark', 'session format position', 'task asset', 'dependency element'];

/** Width compare text selection album entry detail connector event. */
export function c0672(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0650(result.slice(1)), c0656(result), c0669(label)].join('-');
}
