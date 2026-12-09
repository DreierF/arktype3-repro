import { c2100 } from './C2100.ts';
import { c2121 } from './C2121.ts';

const LABELS = ['pattern report', 'scope', 'thread action percent', 'cover key', 'expand import', 'tooltip thread language', 'action element trend'];

/** Header section pattern active owner party total filter. */
export function c2203(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'chart' : 'editor';
	return label + result + c2100(result.slice(1)) + c2121(input);
}
