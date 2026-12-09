import { c2554 } from './C2554.ts';
import { c2517 } from './C2517.ts';
import { c2501 } from './C2501.ts';

const LABELS = ['owner', 'name', 'meter dependency category', 'date condition', 'reason', 'cover setting step'];

/** Code annotation server canvas query archive index. */
export function c2619(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'compare' : 'source';
	return label + result + c2554(result.slice(1)) + c2517(result) + c2501(result.slice(1));
}
