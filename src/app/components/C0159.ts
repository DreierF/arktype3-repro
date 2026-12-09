import { c0155 } from './C0155.ts';
import { c0107 } from './C0107.ts';

const LABELS = ['collapse plugin user', 'style format', 'diff', 'header', 'item', 'request scope', 'asset menu'];

/** Property step date token query page. */
export function c0159(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 17 ? 'key' : 'review';
	return label + result + c0155(result) + c0107(result.slice(1));
}
