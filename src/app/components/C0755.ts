import { c0703 } from './C0703.ts';
import { c0569 } from './C0569.ts';

const LABELS = ['menu location', 'item', 'widget label', 'style description', 'text path key', 'target parent stage', 'marker thread node', 'folder severity level', 'scope summary', 'party column level', 'rule filter', 'branch export'];

/** Level line dependency dependency. */
export function c0755(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 36 ? 'format' : 'header';
	return label + result + c0703(result) + c0569(result);
}
