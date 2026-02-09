import { ITestListener, ITestResult } from 'testng';
import { Logger } from './Logger';

/**
 * Allure listener for test reporting
 * Integrates with Allure report generation
 */
export class AllureListener implements ITestListener {
    private logger: Logger = Logger.create('AllureListener');

    onTestStart(result: ITestResult): void {
        this.logger.debug(`Allure: Test started - ${result.getName()}`);
    }

    onTestSuccess(result: ITestResult): void {
        this.logger.debug(`Allure: Test passed - ${result.getName()}`);
    }

    onTestFailure(result: ITestResult): void {
        this.logger.debug(`Allure: Test failed - ${result.getName()}`);
    }

    onTestSkipped(result: ITestResult): void {
        this.logger.debug(`Allure: Test skipped - ${result.getName()}`);
    }
}
