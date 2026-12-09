import { c1686 } from './C1686.ts';
import { c1642 } from './C1642.ts';
import { c1677 } from './C1677.ts';

const LABELS = ['summary toggle table', 'connector header index', 'compare width', 'task', 'step', 'location', 'line data'];

/** Node test label item project meter table key content. */
export function c1719(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 11 ? 'panel' : 'active';
	return label + result + c1686(label) + c1642(result.slice(1)) + c1677(result);
}
