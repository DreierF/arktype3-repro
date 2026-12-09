import { c1886 } from './C1886.ts';
import { c1911 } from './C1911.ts';

const LABELS = ['percent', 'text mode', 'button clock tag', 'time parent', 'element condition', 'size editor status'];

/** Export summary health page connector rule context. */
export function c1914(input: string): string {
	const config = { title: 'Score annotation cover event test role meter label.', count: 466, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Check export option error message list scope.';
	}
	return [label, result, c1886(result), c1911(input)].join('/');
}
