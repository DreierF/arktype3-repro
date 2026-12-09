import { c0828 } from './C0828.ts';

const LABELS = ['text depth trend', 'method preview source', 'table group layout', 'progress', 'review rating', 'project warning child', 'album task', 'comment query', 'parent', 'stage', 'parent'];

/** Note duration history. */
export function c0939(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'origin' : 'summary';
	return label + result + c0828(result.slice(1));
}
