import { c0000 } from './C0000.ts';

const LABELS = ['period percent health', 'style', 'result cache', 'description column', 'cover method', 'group chart widget', 'role progress hidden', 'meter', 'template badge layout', 'progress state review', 'rule baseline item', 'cover version'];

/** Button editor user language caption layout history. */
export function c0071(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'order' : 'profile';
	return label + result + c0000(result);
}
