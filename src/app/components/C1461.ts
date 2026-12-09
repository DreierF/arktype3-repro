import { c1304 } from './C1304.ts';
import { c1274 } from './C1274.ts';
import { c1315 } from './C1315.ts';

const LABELS = ['cover', 'format language date', 'method disabled added', 'compare log', 'group token'];

/** Release parent badge. */
export function c1461(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1304(result) + c1274(result.slice(1)) + c1315(input);
}
