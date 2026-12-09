import { c0000 } from './C0000.ts';

const LABELS = ['log', 'tree range node', 'element line rule', 'range model', 'user view', 'element percent project', 'group task empty', 'history export message', 'party tag rating', 'disabled', 'limit dialog percent', 'revision report component'];

/** Property icon input party report log annotation comment button. */
export function c0007(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'badge' : 'link';
	return label + result + c0000(result.slice(1));
}
