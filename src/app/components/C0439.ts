import { c0416 } from './C0416.ts';

const LABELS = ['dialog disabled annotation', 'node size project', 'child row header', 'table created query', 'dependency owner period'];

/** Period message history archive key alert. */
export function c0439(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'column' : 'tree';
	return label + result + c0416(input);
}
