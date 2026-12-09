import { c2166 } from './C2166.ts';
import { c2272 } from './C2272.ts';

const LABELS = ['limit', 'health option dashboard', 'export warning', 'diff created change', 'option', 'action', 'directory page'];

/** Link category marker toggle setting. */
export function c2275(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 38 ? 'widget' : 'document';
	return label + result + c2166(result.slice(1)) + c2272(result.slice(1));
}
