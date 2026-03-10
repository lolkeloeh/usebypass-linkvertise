// ==UserScript==
// @name         Linkvertise Redirect Bypass (Production Version)
// @namespace    https://tampermonkey.net/
// @version      2.0.0
// @description  Automatically redirects Linkvertise pages through a bypass API to skip intermediate steps.
// @author       Developer
// @match        *://linkvertise.com/*
// @match        *://*.linkvertise.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

/**
 * -------------------------------------------------------------------------
 * Linkvertise Redirect Bypass
 * -------------------------------------------------------------------------
 * This userscript automatically redirects Linkvertise URLs to a bypass API
 * endpoint that resolves the destination URL without requiring manual steps.
 *
 * Designed with production-quality practices:
 * - Configurable API endpoint
 * - Error handling
 * - Logging utilities
 * - Safe redirect logic
 * - Early execution
 * -------------------------------------------------------------------------
 */

(function () {
    "use strict";

    /**
     * ---------------------------------------------------------------------
     * Configuration
     * ---------------------------------------------------------------------
     */
    const CONFIG = {
        API_ENDPOINT: "https://usebypass.com/api/v1/bypass",
        ENABLE_LOGGING: true
    };

    /**
     * ---------------------------------------------------------------------
     * Logger Utility
     * ---------------------------------------------------------------------
     * Provides controlled console logging for debugging and monitoring.
     */
    const Logger = {
        info: (...args) => {
            if (CONFIG.ENABLE_LOGGING) {
                console.info("[Linkvertise Bypass]", ...args);
            }
        },
        warn: (...args) => {
            if (CONFIG.ENABLE_LOGGING) {
                console.warn("[Linkvertise Bypass]", ...args);
            }
        },
        error: (...args) => {
            console.error("[Linkvertise Bypass]", ...args);
        }
    };

    /**
     * ---------------------------------------------------------------------
     * Utility Functions
     * ---------------------------------------------------------------------
     */

    /**
     * Returns the current page URL.
     * @returns {string}
     */
    function getCurrentUrl() {
        return window.location.href;
    }

    /**
     * Builds the bypass API URL.
     * @param {string} targetUrl
     * @returns {string}
     */
    function buildBypassUrl(targetUrl) {
        const encodedUrl = encodeURIComponent(targetUrl);
        return `${CONFIG.API_ENDPOINT}?url=${encodedUrl}`;
    }

    /**
     * Performs a safe redirect to the bypass endpoint.
     * @param {string} redirectUrl
     */
    function redirect(redirectUrl) {
        try {
            Logger.info("Redirecting to bypass service:", redirectUrl);
            window.location.replace(redirectUrl);
        } catch (error) {
            Logger.error("Redirect failed:", error);
        }
    }

    /**
     * Determines whether the script should execute.
     * Prevents loops or accidental re-execution.
     * @returns {boolean}
     */
    function shouldRun() {
        const current = getCurrentUrl();

        if (!current || current.length === 0) {
            Logger.warn("Invalid URL detected.");
            return false;
        }

        if (current.includes("usebypass.com")) {
            Logger.warn("Already on bypass domain. Execution skipped.");
            return false;
        }

        return true;
    }

    /**
     * ---------------------------------------------------------------------
     * Main Execution
     * ---------------------------------------------------------------------
     */
    function main() {
        if (!shouldRun()) return;

        const currentUrl = getCurrentUrl();
        Logger.info("Processing URL:", currentUrl);

        const bypassUrl = buildBypassUrl(currentUrl);

        redirect(bypassUrl);
    }

    main();

})();
