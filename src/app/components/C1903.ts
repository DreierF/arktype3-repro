import { c1865 } from './C1865.ts';

const LABELS = ['width depth bundle', 'editor', 'collapse active widget', 'added width', 'link content clock', 'party card', 'snapshot report flag', 'result page location', 'annotation'];

/** Import flag origin. */
export function c1903(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 24 ? 'score' : 'scope';
	return label + result + c1865(label);
}
