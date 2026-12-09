import { c2200 } from './C2200.ts';
import { c2133 } from './C2133.ts';
import { c2219 } from './C2219.ts';

const LABELS = ['child query', 'source diff', 'action record index', 'canvas'];

/** Tooltip remark content info target empty tree caption flag. */
export function c2235(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'option' : 'icon';
	return label + result + c2200(input) + c2133(input) + c2219(input);
}
