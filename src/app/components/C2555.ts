import { c2498 } from './C2498.ts';

const LABELS = ['entry layout alert', 'bundle', 'column', 'period', 'button clock', 'loading', 'key compare label', 'parent note dashboard', 'module annotation', 'component note', 'step level', 'server collapse link'];

/** Report result section position. */
export function c2555(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'link' : 'status';
	return label + result + c2498(input);
}
