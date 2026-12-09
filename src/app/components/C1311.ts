import { c1209 } from './C1209.ts';
import { c1287 } from './C1287.ts';
import { c1220 } from './C1220.ts';

const LABELS = ['index range config', 'type setting target', 'level', 'item table', 'chart file percent', 'version', 'height area', 'scope author period', 'component count content', 'widget cover format', 'action flag component'];

/** Unit template score status note index anchor. */
export function c1311(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 14 ? 'export' : 'depth';
	return label + result + c1209(input) + c1287(label) + c1220(result.slice(1));
}
