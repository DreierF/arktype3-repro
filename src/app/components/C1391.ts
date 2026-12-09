import { c1226 } from './C1226.ts';
import { c1202 } from './C1202.ts';
import { c1271 } from './C1271.ts';

const LABELS = ['severity party', 'task column party', 'toggle', 'selection', 'album', 'text issue flag', 'flag identifier', 'title', 'path snapshot step', 'path'];

/** Tag method height action icon user dashboard comment. */
export function c1391(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 32 ? 'time' : 'percent';
	return label + result + c1226(result.slice(1)) + c1202(result) + c1271(result);
}
