import { c1597 } from './C1597.ts';
import { c1713 } from './C1713.ts';

const LABELS = ['data annotation log', 'archive project count', 'icon request', 'style', 'score limit', 'album', 'thread import', 'card', 'table child format', 'description event canvas', 'connector log baseline', 'data'];

/** Score context view dialog owner height spark. */
export function c1775(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'asset' : 'user';
	return label + result + c1597(input) + c1713(result.slice(1));
}
