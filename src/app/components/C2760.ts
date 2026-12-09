import { c2677 } from './C2677.ts';

const LABELS = ['profile panel error', 'comment', 'trend category', 'cache toggle', 'profile default role', 'default', 'text badge loading', 'limit result user', 'issue tag', 'folder module field', 'content', 'tooltip progress template'];

/** Preview row search status tag header node. */
export function c2760(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2677(result)].join('/');
}
