interface Browser_Info {
    INITIALIZED: boolean;
    IS_FIREFOX: boolean | null;
    initialize: () => Promise<void>;
}

const Browser_Info: Browser_Info = {
    INITIALIZED: false,
    IS_FIREFOX: null,
    initialize: async function () {
        if (!this.INITIALIZED) {
            this.INITIALIZED = true;

            this.IS_FIREFOX = false;
            if (browser.runtime.getBrowserInfo) {
                let browser_info = await browser.runtime.getBrowserInfo();
                console.log(browser_info);
                if (browser_info.name === "Firefox") {
                    this.IS_FIREFOX = true;
                }
            }
        }
    },
};

export { Browser_Info };
