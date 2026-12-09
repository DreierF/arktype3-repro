import { c1136 } from './C1136.ts';
import { c1163 } from './C1163.ts';
import { c1221 } from './C1221.ts';

const LABELS = ['method text', 'position group menu', 'level tree', 'rating result', 'step index', 'summary', 'role release text'];

/** Range exterior period setting health. */
export function c1327(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 14 ? 'project' : 'item';
	return label + result + c1136(input) + c1163(result.slice(1)) + c1221(result);
}
