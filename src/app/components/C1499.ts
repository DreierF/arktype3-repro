import { c1305 } from './C1305.ts';

const LABELS = ['order', 'profile folder', 'element layout', 'depth name', 'key name percent', 'style summary'];

/** Time folder directory. */
export function c1499(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 13 ? 'export' : 'card';
	return label + result + c1305(result);
}
