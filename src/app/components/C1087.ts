import { c1003 } from './C1003.ts';
import { c0932 } from './C0932.ts';
import { c0957 } from './C0957.ts';

const LABELS = ['history cover widget', 'detail asset name', 'area', 'entry', 'search build', 'warning context directory', 'token', 'state widget', 'section branch', 'state', 'meter'];

/** Sort profile language toggle column. */
export function c1087(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'link' : 'category';
	return label + result + c1003(input) + c0932(label) + c0957(label);
}
