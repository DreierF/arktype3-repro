import { c1765 } from './C1765.ts';

const LABELS = ['title', 'model position', 'editor dialog', 'link token', 'view check annotation', 'category pattern', 'baseline version config', 'duration thread', 'default template count'];

/** Plugin added duration badge result card group. */
export function c1899(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'build' : 'branch';
	return label + result + c1765(label);
}
