import { c0736 } from './C0736.ts';
import { c0785 } from './C0785.ts';
import { c0746 } from './C0746.ts';

const LABELS = ['asset build entry', 'index health action', 'loading cover menu', 'menu default', 'language', 'clock card'];

/** Width tag path depth owner state format description position. */
export function c0862(input: string): string {
	const config = { title: 'Cover record option.', count: 859, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Change baseline session diff info.';
	}
	return [label, result, c0736(result), c0785(result.slice(1)), c0746(label)].join('/');
}
