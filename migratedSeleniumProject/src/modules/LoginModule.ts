import { WebDriver } from 'selenium-webdriver';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { Logger } from '../utils/Logger';
import { WaitHelper } from '../utils/WaitHelper';

export class LoginModule {
    private driver: WebDriver;
    private loginPage: LoginPage;
    private homePage: HomePage;
    private logger: Logger;
    private waitHelper: WaitHelper;

    constructor(driver: WebDriver) {
        this.driver = driver;
        this.loginPage = new LoginPage(driver);
        this.homePage = new HomePage(driver);
        this.logger = Logger.create('LoginModule');
        this.waitHelper = new WaitHelper(driver);
    }

    /**
     * Perform complete login flow with valid credentials
     */
    async doLogin(username: string, password: string): Promise<boolean> {
        this.logger.section('LOGIN FLOW');

        this.logger.step(1, 'Navigate to login page');
        await this.loginPage.navigate();

        this.logger.step(2, 'Enter username');
        await this.loginPage.enterUsername(username);

        this.logger.step(3, 'Enter password');
        await this.loginPage.enterPassword(password);

        this.logger.step(4, 'Click login button');
        await this.loginPage.clickLogin();

        this.logger.step(5, 'Wait for redirect to home page');
        await this.waitHelper.waitForUrlContains('/home');

        this.logger.info('✓ Login successful');
        this.logger.endSection();
        return true;
    }

    /**
     * Attempt login with invalid credentials and return error message
     */
    async attemptInvalidLogin(username: string, password: string): Promise<string> {
        this.logger.section('INVALID LOGIN ATTEMPT');

        this.logger.step(1, 'Navigate to login page');
        await this.loginPage.navigate();

        this.logger.step(2, 'Enter invalid username');
        await this.loginPage.enterUsername(username);

        this.logger.step(3, 'Enter invalid password');
        await this.loginPage.enterPassword(password);

        this.logger.step(4, 'Click login button');
        await this.loginPage.clickLogin();

        this.logger.step(5, 'Wait for error message');
        await this.loginPage.expectErrorVisible();

        const errorMessage = await this.loginPage.getErrorMessage();
        this.logger.info(`✗ Login failed with message: ${errorMessage}`);
        this.logger.endSection();
        return errorMessage;
    }

    /**
     * Verify the user is logged in
     */
    async verifyLoggedIn(): Promise<void> {
        this.logger.info('Verifying user is logged in');
        await this.homePage.expectUserAvatarVisible();
        this.logger.info('✓ User is logged in');
    }

    /**
     * Verify the user is logged out
     */
    async verifyLoggedOut(): Promise<void> {
        this.logger.info('Verifying user is logged out');
        await this.loginPage.expectOnLoginPage();
        this.logger.info('✓ User is logged out');
    }

    /**
     * Perform logout flow
     */
    async doLogout(): Promise<void> {
        this.logger.section('LOGOUT FLOW');

        this.logger.step(1, 'Click user avatar');
        await this.homePage.clickUserAvatar();

        this.logger.step(2, 'Click logout button');
        await this.homePage.clickLogout();

        this.logger.step(3, 'Wait for redirect to login page');
        await this.waitHelper.waitForUrlContains('/login');

        this.logger.info('✓ Logout successful');
        this.logger.endSection();
    }

    /**
     * Navigate to forgot password page
     */
    async goToForgotPassword(): Promise<void> {
        this.logger.section('FORGOT PASSWORD');

        this.logger.step(1, 'Navigate to login page');
        await this.loginPage.navigate();

        this.logger.step(2, 'Click forgot password link');
        await this.loginPage.clickForgotPassword();

        this.logger.info('✓ Navigated to forgot password page');
        this.logger.endSection();
    }

    /**
     * Navigate to sign up page
     */
    async goToSignUp(): Promise<void> {
        this.logger.section('SIGN UP');

        this.logger.step(1, 'Navigate to login page');
        await this.loginPage.navigate();

        this.logger.step(2, 'Click sign up link');
        await this.loginPage.clickSignUp();

        this.logger.info('✓ Navigated to sign up page');
        this.logger.endSection();
    }

    /**
     * Login with remember me option enabled
     */
    async doLoginWithRememberMe(username: string, password: string): Promise<boolean> {
        this.logger.section('LOGIN WITH REMEMBER ME');

        this.logger.step(1, 'Navigate to login page');
        await this.loginPage.navigate();

        this.logger.step(2, 'Enter username');
        await this.loginPage.enterUsername(username);

        this.logger.step(3, 'Enter password');
        await this.loginPage.enterPassword(password);

        this.logger.step(4, 'Enable remember me');
        await this.loginPage.toggleRememberMe();

        this.logger.step(5, 'Click login button');
        await this.loginPage.clickLogin();

        this.logger.step(6, 'Wait for redirect to home page');
        await this.waitHelper.waitForUrlContains('/home');

        this.logger.info('✓ Login with remember me successful');
        this.logger.endSection();
        return true;
    }
}
