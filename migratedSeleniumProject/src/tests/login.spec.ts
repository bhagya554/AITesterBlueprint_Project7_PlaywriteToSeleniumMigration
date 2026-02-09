import { expect } from 'chai';
import { createTestFixture } from '../fixtures/TestBase';
import { LoginModule } from '../modules/LoginModule';
import { WaitHelper } from '../utils/WaitHelper';
import usersData from '../testdata/users.json';

/**
 * Login Tests Suite
 * Tests the login functionality of the application
 */
describe('@Smoke @Login Login Tests', () => {
    let fixture: any;
    let loginModule: LoginModule;
    let waitHelper: WaitHelper;

    beforeEach(async () => {
        fixture = await createTestFixture('LoginTests');
        loginModule = fixture.loginModule;
        waitHelper = new WaitHelper(fixture.driver);
    });

    afterEach(async () => {
        if (fixture) {
            await fixture.cleanup();
        }
    });

    /**
     * Test: Login with valid credentials @P0
     */
    test('@P0 testLoginWithValidCredentials - should login with valid credentials', async () => {
        const validUser = usersData.validUsers[0];

        await loginModule.doLogin(validUser.username, validUser.password);
        await loginModule.verifyLoggedIn();

        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.include('/home');
    });

    /**
     * Test: Login with remember me option @P1
     */
    test('@P1 @Regression testLoginWithRememberMe - should login with remember me option', async () => {
        const validUser = usersData.validUsers[0];

        await loginModule.doLoginWithRememberMe(
            validUser.username,
            validUser.password
        );
        await loginModule.verifyLoggedIn();

        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.include('/home');
    });

    /**
     * Test: Logout successfully @P1
     */
    test('@P1 @Regression testLogoutSuccessfully - should logout successfully', async () => {
        const validUser = usersData.validUsers[0];

        // First login
        await loginModule.doLogin(validUser.username, validUser.password);
        await loginModule.verifyLoggedIn();

        // Then logout
        await loginModule.doLogout();
        await loginModule.verifyLoggedOut();
    });

    /**
     * Test: Login with invalid credentials @P0
     */
    test('@P0 testLoginWithInvalidCredentials - should show error with invalid credentials', async () => {
        const invalidUser = usersData.invalidUsers[0];

        const errorMessage = await loginModule.attemptInvalidLogin(
            invalidUser.username,
            invalidUser.password
        );

        expect(errorMessage).to.include(invalidUser.expectedError);
    });

    /**
     * Test: Login with empty username @P1
     */
    test('@P1 @Regression testLoginWithEmptyUsername - should show error with empty username', async () => {
        const emptyUsernameUser = usersData.invalidUsers.find(
            (u: any) => u.username === ''
        );

        if (emptyUsernameUser) {
            const errorMessage = await loginModule.attemptInvalidLogin(
                emptyUsernameUser.username,
                emptyUsernameUser.password
            );

            expect(errorMessage).to.include(emptyUsernameUser.expectedError);
        }
    });

    /**
     * Test: Login with empty password @P1
     */
    test('@P1 @Regression testLoginWithEmptyPassword - should show error with empty password', async () => {
        const emptyPasswordUser = usersData.invalidUsers.find(
            (u: any) => u.password === ''
        );

        if (emptyPasswordUser) {
            const errorMessage = await loginModule.attemptInvalidLogin(
                emptyPasswordUser.username,
                emptyPasswordUser.password
            );

            expect(errorMessage).to.include(emptyPasswordUser.expectedError);
        }
    });

    /**
     * Test: Login form elements are displayed @P0
     */
    test('@P0 testLoginFormElementsDisplayed - should display login form elements', async () => {
        await fixture.loginPage.navigate();

        await fixture.loginPage.expectUsernameFieldVisible();
        await fixture.loginPage.expectPasswordFieldVisible();
        await fixture.loginPage.expectLoginButtonEnabled();
    });

    /**
     * Test: Navigate to forgot password page @P2
     */
    test('@P2 @Regression testNavigateToForgotPassword - should navigate to forgot password page', async () => {
        await loginModule.goToForgotPassword();
        // Verify forgot password page is displayed
        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.include('/forgot-password');
    });

    /**
     * Test: Navigate to sign up page @P2
     */
    test('@P2 @Regression testNavigateToSignUp - should navigate to sign up page', async () => {
        await loginModule.goToSignUp();
        // Verify sign up page is displayed
        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.include('/signup');
    });
});
