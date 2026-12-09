import { c2557 } from './C2557.ts';
import { c2684 } from './C2684.ts';
import { c2576 } from './C2576.ts';

const LABELS = ['width', 'expand annotation', 'rating method progress', 'warning tag', 'build disabled rule', 'status order'];

/** Rating warning remark trend property warning layout dependency. */
export function c2713(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2557(label) + c2684(input) + c2576(input);
}
