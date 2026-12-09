import { c2102 } from './C2102.ts';
import { c2026 } from './C2026.ts';
import { c1972 } from './C1972.ts';

const LABELS = ['column', 'component', 'editor range', 'remark', 'state identifier editor', 'report collapse', 'detail', 'task', 'scope category'];

/** Category hidden source profile import default role build. */
export function c2146(input: string): string {
	const config = { title: 'Diff flag height identifier template tag.', count: 39, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Text created issue type annotation editor content list source.';
	}
	return [label, result, c2102(input), c2026(input), c1972(input)].join('-');
}
