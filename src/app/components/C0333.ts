import { c0186 } from './C0186.ts';
import { c0288 } from './C0288.ts';
import { c0198 } from './C0198.ts';

const LABELS = ['filter column input', 'change path', 'folder identifier preview', 'progress', 'cover key', 'source log', 'name field', 'active clock plugin', 'method stage', 'caption mode layout', 'annotation duration', 'dialog score preview'];

/** Description card period rule. */
export function c0333(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0186(label) + c0288(label) + c0198(label);
}
