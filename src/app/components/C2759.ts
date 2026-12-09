import { c2704 } from './C2704.ts';

const LABELS = ['exterior version label', 'export setting clock', 'component node panel', 'template marker', 'width page', 'step', 'group'];

/** Asset dependency location warning build. */
export function c2759(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'baseline' : 'widget';
	return label + result + c2704(label);
}
