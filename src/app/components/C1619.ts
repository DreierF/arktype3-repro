import { c1506 } from './C1506.ts';

const LABELS = ['card', 'token', 'note', 'score compare annotation', 'asset', 'level', 'anchor', 'cover compare', 'mode date', 'card'];

/** Date child result element period status build. */
export function c1619(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'annotation' : 'action';
	return label + result + c1506(input);
}
