/**
 * Base Page Object
 * Centralizes shared browser navigation helpers.
 */
export default class Page {
    /**
     * Opens a route relative to the configured baseUrl.
     */
    public open(path: string) {
        return browser.url(path);
    }
}
