import { c1288 } from './C1288.ts';

const LABELS = ['spark context', 'score default label', 'name editor', 'depth progress method', 'layout diff', 'icon session area', 'profile', 'limit scope', 'trend index issue', 'state chart record'];

/** Remark location collapse table. */
export function c1475(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 36 ? 'module' : 'rule';
	return label + result + c1288(result);
}
