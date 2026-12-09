/** Generated enum. Do not modify this file. */

export type LogLevelEntry = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL';

export class LogLevel<N extends LogLevelEntry = LogLevelEntry> {
	static readonly DEBUG = new LogLevel(0, 'DEBUG', 'Debug');
	static readonly INFO = new LogLevel(1, 'INFO', 'Info');
	static readonly WARN = new LogLevel(2, 'WARN', 'Warn');
	static readonly ERROR = new LogLevel(3, 'ERROR', 'Error');
	static readonly FATAL = new LogLevel(4, 'FATAL', 'Fatal');
	static readonly values: LogLevel[] = [
		LogLevel.DEBUG,
		LogLevel.INFO,
		LogLevel.WARN,
		LogLevel.ERROR,
		LogLevel.FATAL
	];

	private constructor(
		public readonly ordinal: number,
		public readonly name: N,
		public readonly readableName: string
	) {}

	toString(): string {
		return this.name;
	}

	/** @return The enum entry of the given name. */
	public static valueOf(entry: LogLevelEntry): LogLevel {
		return LogLevel[entry];
	}
}
