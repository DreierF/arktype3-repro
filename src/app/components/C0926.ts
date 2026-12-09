import { c0803 } from './C0803.ts';
import { c0904 } from './C0904.ts';
import { c0772 } from './C0772.ts';

const LABELS = ['sort', 'parent', 'comment party change', 'title comment created', 'source meter'];

/** Child import owner report label. */
export function c0926(input: string): string {
	const config = { title: 'Collapse detail key party.', count: 658, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Model link toggle collapse card.';
	}
	return [label, result, c0803(result.slice(1)), c0904(result.slice(1)), c0772(result.slice(1))].join(' ');
}
