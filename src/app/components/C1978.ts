import { c1877 } from './C1877.ts';

const LABELS = ['caption', 'revision change', 'empty', 'row height pattern', 'origin context expand', 'anchor', 'owner period'];

/** Icon rating created thread list. */
export function c1978(input: string): string {
	const config = { title: 'Size role title owner account.', count: 282, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Scope label dependency card.';
	}
	return [label, result, c1877(label)].join(' ');
}
