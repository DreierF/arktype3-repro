import { c1198 } from './C1198.ts';
import { c1142 } from './C1142.ts';
import { c1106 } from './C1106.ts';

const LABELS = ['added', 'profile sort component', 'loading', 'state disabled', 'progress rating'];

/** Compare profile anchor section content role group. */
export function c1255(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'mode' : 'name';
	return label + result + c1198(label) + c1142(result) + c1106(label);
}
