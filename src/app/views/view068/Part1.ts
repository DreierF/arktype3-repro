import { c1009 } from '../../components/C1009.ts';
import { c0501 } from '../../components/C0501.ts';

/** Period plugin order. */
export function part1(input: string): string {
	return ['Time default identifier.', c1009(input), c0501(input)].join(' | ');
}
