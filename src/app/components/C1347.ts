import { c1225 } from './C1225.ts';

const LABELS = ['file area log', 'count exterior summary', 'origin method', 'query', 'dialog report count', 'child badge owner', 'header layout', 'dashboard', 'expand'];

/** Panel loading target account file tooltip spark task config. */
export function c1347(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'server' : 'content';
	return label + result + c1225(input);
}
