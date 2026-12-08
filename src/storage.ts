if (!globalThis.browser) {
    // for chrome versions before 148
    // @ts-expect-error
    globalThis.browser = chrome;
}

class Setting {
    private name: string;
    private default_value: any;

    constructor(name: string, default_value: any) {
        this.name = name;
        this.default_value = default_value;
    }

    async set_value(value: any) {
        const storage_update: { [key: string]: any } = {};
        storage_update[this.name] = value;
        await browser.storage.local.set(storage_update);
    }

    async get_value() {
        // if there is no value, default value is set and returned
        let storage_object = await browser.storage.local.get(this.name);
        let value = storage_object[this.name];
        if (value === undefined) {
            await this.set_value(this.default_value);
            return this.default_value;
        }
        return value;
    }

    add_on_changed_listener(callback: (new_value: any) => void) {
        browser.storage.local.onChanged.addListener((changes) => {
            if (changes[this.name] !== undefined) {
                var new_value = changes[this.name].newValue ?? this.default_value;
                callback(new_value);
            }
        });
    }
}

class Boolean_Setting extends Setting {
    constructor(name: string, default_value: boolean) {
        super(name, default_value);
    }

    async set_value(value: boolean) {
        await super.set_value(value);
    }

    async get_value() {
        return (await super.get_value()) as boolean;
    }

    async is_enabled() {
        return await this.get_value();
    }
    async enable() {
        await this.set_value(true);
    }
    async disable() {
        await this.set_value(false);
    }

    add_on_changed_listener(callback: (new_value: boolean) => void) {
        super.add_on_changed_listener(callback);
    }

    add_on_enabled_listener(callback: () => void) {
        this.add_on_changed_listener(function (new_value) {
            if (new_value === true) {
                callback();
            }
        });
    }
    add_on_disabled_listener(callback: () => void) {
        this.add_on_changed_listener(function (new_value) {
            if (new_value === false) {
                callback();
            }
        });
    }
}

const Restructure_Notifications_Setting = new Boolean_Setting("restructure_notifications", true);
const Highlight_Important_Notifications_Setting = new Boolean_Setting("highlight_important_notifications", false);
const Highlight_Colour_Setting = new Setting("highlight_colour", "#880088");

export { Restructure_Notifications_Setting, Highlight_Important_Notifications_Setting, Highlight_Colour_Setting };
