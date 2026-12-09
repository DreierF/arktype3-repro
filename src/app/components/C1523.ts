import { c1455 } from './C1455.ts';
import { c1349 } from './C1349.ts';
import { c1460 } from './C1460.ts';

const LABELS = ['table reason value', 'history key time', 'origin export height', 'mode icon', 'expand update'];

/** Range task content. */
export function c1523(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'filter' : 'tree';
	return label + result + c1455(result) + c1349(label) + c1460(result.slice(1));
}
