import { c1297 } from './C1297.ts';
import { c1225 } from './C1225.ts';
import { c1228 } from './C1228.ts';

const LABELS = ['message duration', 'figure', 'preview', 'archive view tag', 'search event area'];

/** Album review tree value default spark task unit. */
export function c1375(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 38 ? 'spark' : 'directory';
	return label + result + c1297(result.slice(1)) + c1225(result) + c1228(input);
}
