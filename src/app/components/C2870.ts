import { c2689 } from './C2689.ts';

const LABELS = ['report owner', 'badge detail', 'template record', 'key', 'query version', 'compare result', 'section figure tooltip', 'preview'];

/** Element severity branch. */
export function c2870(input: string): string {
	const config = { title: 'Plugin test result message child.', count: 574, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Thread update message query.';
	}
	return [label, result, c2689(result.slice(1))].join('-');
}
