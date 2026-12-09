import { c0148 } from './C0148.ts';
import { c0243 } from './C0243.ts';

const LABELS = ['toggle', 'default', 'dashboard task file', 'created', 'table origin trend', 'title'];

/** Position comment meter. */
export function c0279(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'stage' : 'description';
	return label + result + c0148(label) + c0243(result.slice(1));
}
