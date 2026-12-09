import { c1029 } from './C1029.ts';
import { c1076 } from './C1076.ts';

const LABELS = ['cache note', 'target record', 'area', 'tree option session', 'server', 'diff'];

/** Dialog created connector row diff text. */
export function c1159(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'result' : 'action';
	return label + result + c1029(result) + c1076(input);
}
