import { c2387 } from './C2387.ts';
import { c2431 } from './C2431.ts';

const LABELS = ['widget', 'directory added', 'issue test marker', 'expand baseline diff', 'release percent name', 'task limit uptake', 'project token', 'title'];

/** Context menu widget toggle annotation event option. */
export function c2485(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2387(result.slice(1)) + c2431(input);
}
