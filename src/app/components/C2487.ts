import { c2441 } from './C2441.ts';

const LABELS = ['role state area', 'bundle document size', 'button severity', 'uptake asset', 'preview baseline', 'button', 'query comment', 'error'];

/** Author role request account width unit. */
export function c2487(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'condition' : 'parent';
	return label + result + c2441(result);
}
