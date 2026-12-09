import { c1241 } from './C1241.ts';
import { c1285 } from './C1285.ts';

const LABELS = ['index collapse disabled', 'message version', 'tree', 'document message file', 'trend', 'address state'];

/** Toggle stage party text server percent. */
export function c1321(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1241(result.slice(1)) + c1285(result.slice(1));
}
