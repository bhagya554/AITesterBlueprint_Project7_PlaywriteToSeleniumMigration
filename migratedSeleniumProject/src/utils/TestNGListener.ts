import { ITestListener, ITestResult, TestListenerAdapter } from 'testng';
import { Logger } from './Logger';

/**
 * Custom TestNG Listener for test execution reporting
 */
export class TestNGListener extends TestListenerAdapter implements ITestListener {
    private logger: Logger = Logger.create('TestNGListener');

    /**
     * Called before a test starts
     */
    onTestStart(result: ITestResult): void {
        this.logger.section(`TEST START: ${result.getName()}`);
        this.logger.info(
            `Groups: ${result.getMethod().getGroups().join(', ') || 'No groups'}`
        );
    }

    /**
     * Called when a test passes
     */
    onTestSuccess(result: ITestResult): void {
        const duration = result.getEndMillis() - result.getStartMillis();
        this.logger.testResult(result.getName(), true, `Duration: ${duration}ms`);
        this.logger.endSection();
    }

    /**
     * Called when a test fails
     */
    onTestFailure(result: ITestResult): void {
        const duration = result.getEndMillis() - result.getStartMillis();
        this.logger.testResult(
            result.getName(),
            false,
            `Duration: ${duration}ms - ${result.getThrowable()}`
        );
        this.logger.error(`Failure: ${result.getThrowable()?.toString()}`);
        this.logger.endSection();
    }

    /**
     * Called when a test is skipped
     */
    onTestSkipped(result: ITestResult): void {
        this.logger.warn(`SKIPPED: ${result.getName()}`);
        this.logger.endSection();
    }
}
