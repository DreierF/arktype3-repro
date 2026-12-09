import { c1536 } from './C1536.ts';
import { c1619 } from './C1619.ts';

const LABELS = ['style active', 'duration record', 'target component card', 'address comment origin', 'stage format request', 'added dialog summary', 'height template', 'style archive group', 'data search step', 'name page score'];

/** Location server change data section. */
export function c1675(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'user' : 'user';
	return label + result + c1536(input) + c1619(input);
}
