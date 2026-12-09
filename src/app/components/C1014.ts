import { c0866 } from './C0866.ts';
import { c0869 } from './C0869.ts';

const LABELS = ['level', 'row', 'name', 'format header action', 'severity', 'version', 'option', 'meter', 'order group error', 'default'];

/** Duration album header code diff warning menu. */
export function c1014(input: string): string {
	const config = { title: 'Item level user button.', count: 135, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Model order server score tree.';
	}
	return [label, result, c0866(result.slice(1)), c0869(result.slice(1))].join('/');
}
