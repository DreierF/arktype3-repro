import { c2181 } from './C2181.ts';
import { c2187 } from './C2187.ts';

const LABELS = ['hidden module token', 'target warning', 'preview column update', 'target token user', 'plugin hidden style', 'dialog exterior', 'style', 'badge history', 'config', 'item'];

/** Height duration panel source event content expand button folder. */
export function c2327(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'uptake' : 'method';
	return label + result + c2181(result.slice(1)) + c2187(result.slice(1));
}
