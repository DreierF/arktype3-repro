import { c0063 } from './C0063.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['property card method', 'role', 'option icon layout', 'entry description panel', 'percent component', 'description', 'group warning', 'condition panel', 'location', 'version template text'];

/** Comment test content method action. */
export function c0083(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'content' : 'option';
	return label + result + c0063(result) + c0000(result);
}
