import { c0684 } from './C0684.ts';
import { c0777 } from './C0777.ts';

const LABELS = ['account session', 'label empty', 'role role', 'sort', 'cache editor', 'disabled import', 'album report collapse', 'folder comment', 'created party', 'size change', 'message compare archive', 'unit user group'];

/** Duration format issue snapshot query directory release link. */
export function c0833(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0684(result) + c0777(result.slice(1));
}
