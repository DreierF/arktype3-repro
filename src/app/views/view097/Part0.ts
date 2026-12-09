import { c0837 } from '../../components/C0837.ts';
import { c0920 } from '../../components/C0920.ts';
import { c1767 } from '../../components/C1767.ts';

/** Connector count revision link bundle profile. */
export function part0(input: string): string {
	return ['Diff disabled release type.', c0837(input), c0920(input), c1767(input)].join(' | ');
}
