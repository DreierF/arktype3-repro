import { c2065 } from './C2065.ts';
import { c2085 } from './C2085.ts';
import { c2058 } from './C2058.ts';

const LABELS = ['import expand', 'category badge', 'list', 'tree', 'condition dialog', 'pattern', 'group location panel', 'date'];

/** Name folder description path selection default issue. */
export function c2119(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 27 ? 'author' : 'uptake';
	return label + result + c2065(label) + c2085(label) + c2058(result.slice(1));
}
