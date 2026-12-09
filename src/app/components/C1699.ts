import { c1562 } from './C1562.ts';

const LABELS = ['step rating', 'filter', 'path menu album', 'state element meter', 'style change identifier', 'hidden title', 'component meter', 'code code', 'compare toggle', 'baseline marker node'];

/** Section position document step total album option option. */
export function c1699(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 27 ? 'caption' : 'clock';
	return label + result + c1562(result.slice(1));
}
