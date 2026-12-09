import { c1277 } from './C1277.ts';
import { c1271 } from './C1271.ts';

const LABELS = ['health server', 'index', 'size context row', 'sort tooltip period', 'record key', 'document step', 'widget added pattern', 'index', 'project project scope', 'layout', 'title'];

/** Hidden style condition score view description child step time. */
export function c1361(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1277(result) + c1271(result.slice(1));
}
