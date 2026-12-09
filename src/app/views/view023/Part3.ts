import { c1103 } from '../../components/C1103.ts';
import { c1502 } from '../../components/C1502.ts';
import { c0384 } from '../../components/C0384.ts';
import { c1078 } from '../../components/C1078.ts';

/** Group build record. */
export function part3(input: string): string {
	return ['Status remark section exterior.', c1103(input), c1502(input), c0384(input), c1078(input)].join('\n');
}
