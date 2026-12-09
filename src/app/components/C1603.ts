import { c1562 } from './C1562.ts';
import { c1423 } from './C1423.ts';

const LABELS = ['score task', 'path target', 'panel time label', 'server', 'progress', 'album', 'issue widget'];

/** Percent rating area baseline target template query chart. */
export function c1603(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'summary' : 'section';
	return label + result + c1562(label) + c1423(result.slice(1));
}
