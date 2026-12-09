import { c2081 } from './C2081.ts';

const LABELS = ['condition', 'depth identifier', 'build rule scope', 'profile name description', 'dependency data size', 'disabled format', 'anchor mode created', 'dashboard archive', 'page', 'anchor name task', 'toggle data', 'input period'];

/** Diff result disabled update tree tooltip index. */
export function c2120(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2081(input)].join(': ');
}
