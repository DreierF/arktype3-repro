import { c1142 } from './C1142.ts';
import { c1221 } from './C1221.ts';

const LABELS = ['rating', 'report request index', 'task key figure', 'project', 'parent score widget', 'data button added', 'import', 'sort', 'section', 'count owner', 'column', 'info trend'];

/** Review marker context view action. */
export function c1227(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'count' : 'token';
	return label + result + c1142(label) + c1221(result.slice(1));
}
