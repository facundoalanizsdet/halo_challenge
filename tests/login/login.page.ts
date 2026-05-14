import Page from '../shared/page';

/**
 * Login Page Object
 * Handles selectors and actions for authentication.
 */
class LoginPage extends Page {
    public get inputUsername() { return $('[data-test="username"]'); }
    public get inputPassword() { return $('[data-test="password"]'); }
    public get btnSubmit() { return $('[data-test="login-button"]'); }
    public get errorMessage() { return $('[data-test="error"]'); }

    /**
     * Returns the login error message shown by the UI.
     */
    public async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitForDisplayed();
        return this.errorMessage.getText();
    }

    /**
     * Performs a standard login attempt.
     */
    public async login(username: string, password: string): Promise<void> {
        await this.inputUsername.waitForDisplayed();
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    /**
     * Loads the login page.
     */
    public open() {
        return super.open('');
    }
}

export default new LoginPage();
