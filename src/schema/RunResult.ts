import { RunOutcome } from '../enums/RunOutcome.ts';
import { enumBitSetType } from './Enum.ts';

/** The filter of a run list: a bitset of run outcomes plus a minimum duration. */
export const RUN_RESULT_SCHEMA = enumBitSetType(RunOutcome, RunOutcome.values).and({
	'min-duration': 'number?',
	'show-skipped': 'boolean = true'
});
