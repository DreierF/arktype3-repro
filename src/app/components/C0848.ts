import { c0783 } from './C0783.ts';

const LABELS = ['change log', 'style link', 'project', 'template channel', 'summary result list', 'severity', 'import', 'review item score', 'view', 'project asset setting', 'message', 'status figure created'];

/** Archive severity path. */
export function c0848(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0783(result)].join('/');
}
