import { c0948 } from './C0948.ts';
import { c0952 } from './C0952.ts';
import { c1025 } from './C1025.ts';

const LABELS = ['detail content', 'account title component', 'annotation project', 'line', 'duration template', 'field', 'preview order card', 'duration', 'link', 'mode address', 'server', 'step'];

/** Order filter depth update. */
export function c1127(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'anchor' : 'expand';
	return label + result + c0948(label) + c0952(result) + c1025(label);
}
