import { c1803 } from './C1803.ts';
import { c1704 } from './C1704.ts';
import { c1872 } from './C1872.ts';

const LABELS = ['task', 'location query rule', 'category', 'summary', 'dashboard input spark'];

/** Field config text. */
export function c1895(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'default' : 'row';
	return label + result + c1803(input) + c1704(label) + c1872(result.slice(1));
}
