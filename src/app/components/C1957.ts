import { c1837 } from './C1837.ts';
import { c1882 } from './C1882.ts';
import { c1835 } from './C1835.ts';

const LABELS = ['meter page section', 'history header', 'target name setting', 'count', 'empty', 'disabled location', 'module', 'alert state state', 'field', 'tag parent', 'entry author', 'session'];

/** Key child list name archive tooltip. */
export function c1957(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1837(result) + c1882(label) + c1835(result);
}
