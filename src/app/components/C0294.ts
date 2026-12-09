import { c0208 } from './C0208.ts';
import { c0191 } from './C0191.ts';

const LABELS = ['history', 'check tooltip', 'rule source source', 'build height comment', 'thread', 'album'];

/** Active index disabled. */
export function c0294(input: string): string {
	const config = { title: 'Import stage change table text.', count: 224, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Party branch log token record description party data flag.';
	}
	return [label, result, c0208(result.slice(1)), c0191(result)].join('/');
}
