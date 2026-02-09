export enum LogLevel {
    DEBUG = 'DEBUG',
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
    STEP = 'STEP',
}

export class Logger {
    private context: string;
    private static logLevel: LogLevel = LogLevel.INFO;
    private stepCounter: number = 0;

    constructor(context: string) {
        this.context = context;
    }

    /**
     * Create a new Logger instance with the given context
     */
    static create(context: string): Logger {
        return new Logger(context);
    }

    /**
     * Set the global log level
     */
    static setLogLevel(level: LogLevel): void {
        Logger.logLevel = level;
    }

    /**
     * Get the current log level
     */
    static getLogLevel(): LogLevel {
        return Logger.logLevel;
    }

    private formatMessage(level: LogLevel, message: string): string {
        return `[${new Date().toISOString()}] [${level}] [${this.context}] ${message}`;
    }

    private shouldLog(level: LogLevel): boolean {
        const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR, LogLevel.STEP];
        return levels.indexOf(level) >= levels.indexOf(Logger.logLevel);
    }

    /**
     * Log a debug message
     */
    debug(message: string): void {
        if (this.shouldLog(LogLevel.DEBUG)) {
            console.debug(this.formatMessage(LogLevel.DEBUG, message));
        }
    }

    /**
     * Log an info message
     */
    info(message: string): void {
        if (this.shouldLog(LogLevel.INFO)) {
            console.info(this.formatMessage(LogLevel.INFO, message));
        }
    }

    /**
     * Log a warning message
     */
    warn(message: string): void {
        if (this.shouldLog(LogLevel.WARN)) {
            console.warn(this.formatMessage(LogLevel.WARN, message));
        }
    }

    /**
     * Log an error message
     */
    error(message: string): void {
        if (this.shouldLog(LogLevel.ERROR)) {
            console.error(this.formatMessage(LogLevel.ERROR, message));
        }
    }

    /**
     * Log a step message for test execution
     */
    step(stepNumber: number, message: string): void {
        if (this.shouldLog(LogLevel.STEP)) {
            const stepMessage = `[STEP ${stepNumber}] ${message}`;
            console.log(this.formatMessage(LogLevel.STEP, stepMessage));
        }
    }

    /**
     * Log with custom indentation
     */
    indent(message: string, level: number = 1): void {
        const indentation = '  '.repeat(level);
        this.info(`${indentation}${message}`);
    }

    /**
     * Start a test section
     */
    section(title: string): void {
        console.log('\n');
        console.log('═'.repeat(60));
        console.log(this.formatMessage(LogLevel.INFO, `${title}`));
        console.log('═'.repeat(60));
        this.stepCounter = 0;
    }

    /**
     * End a test section
     */
    endSection(): void {
        console.log('═'.repeat(60));
        console.log('\n');
    }

    /**
     * Log test result
     */
    testResult(testName: string, passed: boolean, message?: string): void {
        const result = passed ? '✓ PASS' : '✗ FAIL';
        const logMessage = message ? `${result} - ${testName}: ${message}` : `${result} - ${testName}`;
        if (passed) {
            console.log(this.formatMessage(LogLevel.INFO, `\x1b[32m${logMessage}\x1b[0m`));
        } else {
            console.error(this.formatMessage(LogLevel.ERROR, `\x1b[31m${logMessage}\x1b[0m`));
        }
    }
}
