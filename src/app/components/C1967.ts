import { c1913 } from './C1913.ts';

const LABELS = ['alert', 'anchor', 'detail column source', 'search dependency connector', 'default code', 'label', 'search score', 'baseline view'];

/** Config menu anchor review source condition preview rating anchor. */
export function c1967(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'asset' : 'element';
	return label + result + c1913(result.slice(1));
}
