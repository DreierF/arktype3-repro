import { c2509 } from './C2509.ts';
import { c2435 } from './C2435.ts';
import { c2470 } from './C2470.ts';

const LABELS = ['author issue', 'folder data alert', 'path snapshot', 'line', 'duration expand uptake', 'alert', 'project', 'element element depth'];

/** Option dashboard snapshot added diff config flag active. */
export function c2625(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2509(input) + c2435(label) + c2470(result.slice(1));
}
