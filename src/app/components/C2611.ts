import { c2422 } from './C2422.ts';

const LABELS = ['index text', 'property badge', 'selection', 'state value', 'tag', 'date warning', 'filter file', 'dependency'];

/** Version entry folder build period mode. */
export function c2611(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 26 ? 'version' : 'compare';
	return label + result + c2422(result);
}
