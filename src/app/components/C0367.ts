import { c0180 } from './C0180.ts';
import { c0271 } from './C0271.ts';
import { c0181 } from './C0181.ts';

const LABELS = ['model asset line', 'note origin', 'config limit', 'source section', 'context', 'progress list', 'record record', 'anchor', 'severity'];

/** Archive version channel asset widget area empty unit empty. */
export function c0367(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'context' : 'context';
	return label + result + c0180(label) + c0271(label) + c0181(result.slice(1));
}
