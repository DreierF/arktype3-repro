import { c2005 } from './C2005.ts';
import { c2063 } from './C2063.ts';
import { c2144 } from './C2144.ts';

const LABELS = ['user template', 'model warning directory', 'connector progress', 'component level', 'address party', 'component preview percent', 'added'];

/** Panel stage history duration clock version expand key plugin. */
export function c2153(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2005(input) + c2063(label) + c2144(label);
}
