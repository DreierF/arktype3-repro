import { c1066 } from './C1066.ts';
import { c1076 } from './C1076.ts';
import { c1153 } from './C1153.ts';

const LABELS = ['directory', 'summary module range', 'uptake column created', 'loading exterior result', 'session', 'line section range', 'cover height', 'update key value', 'date'];

/** Area bundle caption result. */
export function c1243(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 30 ? 'task' : 'width';
	return label + result + c1066(result.slice(1)) + c1076(result.slice(1)) + c1153(label);
}
