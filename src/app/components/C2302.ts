import { c2139 } from './C2139.ts';
import { c2193 } from './C2193.ts';

const LABELS = ['note', 'note data', 'entry', 'expand', 'spark text', 'state', 'detail album', 'album owner', 'thread dependency identifier'];

/** Type style test condition caption line. */
export function c2302(input: string): string {
	const config = { title: 'Expand detail name parent.', count: 335, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Setting editor status history.';
	}
	return [label, result, c2139(result), c2193(input)].join('/');
}
