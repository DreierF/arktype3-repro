import { c0803 } from './C0803.ts';
import { c0826 } from './C0826.ts';

const LABELS = ['result limit figure', 'comment group', 'button', 'uptake stage', 'note log category', 'directory comment'];

/** Query check level state folder date party disabled limit. */
export function c0943(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'depth' : 'name';
	return label + result + c0803(label) + c0826(input);
}
