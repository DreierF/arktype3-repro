import { c2378 } from './C2378.ts';

const LABELS = ['condition', 'progress count date', 'owner expand element', 'name note', 'icon unit review', 'remark request'];

/** Text unit row label summary location range percent test. */
export function c2519(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 34 ? 'content' : 'sort';
	return label + result + c2378(result.slice(1));
}
