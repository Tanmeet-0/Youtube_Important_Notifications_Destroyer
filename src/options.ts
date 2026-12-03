import {
    Restructure_Notifications_Setting,
    Highlight_Important_Notifications_Setting,
    Highlight_Colour_Setting,
} from "./settings";

import { Browser_Info } from "./browser_info";

window.addEventListener("load", async function () {
    await Browser_Info.initialize();
    let restructure_notifications_enable_button = document.getElementById(
        "enable_restructuring_notifications",
    ) as HTMLButtonElement | null;
    let restructure_notifications_disable_button = document.getElementById(
        "disable_restructuring_notifications",
    ) as HTMLButtonElement | null;

    let highlight_important_notifications_enable_button = document.getElementById(
        "enable_highlighting_important_notification",
    ) as HTMLButtonElement | null;
    let highlight_important_notifications_disable_button = document.getElementById(
        "disable_highlighting_important_notification",
    ) as HTMLButtonElement | null;

    let highlight_colour_input = document.getElementById("highlight_colour") as HTMLInputElement | null;

    let alternate_colour_input_section = document.getElementById("alternate_colour_input_section") as HTMLDivElement | null;

    let alternate_highlight_colour_red_part_input = document.getElementById(
        "alternate_highlight_colour_red_part",
    ) as HTMLInputElement | null;
    let alternate_highlight_colour_green_part_input = document.getElementById(
        "alternate_highlight_colour_green_part",
    ) as HTMLInputElement | null;
    let alternate_highlight_colour_blue_part_input = document.getElementById(
        "alternate_highlight_colour_blue_part",
    ) as HTMLInputElement | null;

    restructure_notifications_enable_button!.addEventListener("click", async function () {
        await Restructure_Notifications_Setting.enable();
        restructure_notifications_enable_button!.classList.add("selected");
        restructure_notifications_disable_button!.classList.remove("selected");
    });
    restructure_notifications_disable_button!.addEventListener("click", async function () {
        await Restructure_Notifications_Setting.disable();
        restructure_notifications_disable_button!.classList.add("selected");
        restructure_notifications_enable_button!.classList.remove("selected");
    });

    highlight_important_notifications_enable_button!.addEventListener("click", async function () {
        await Highlight_Important_Notifications_Setting.enable();
        highlight_important_notifications_enable_button!.classList.add("selected");
        highlight_important_notifications_disable_button!.classList.remove("selected");
    });
    highlight_important_notifications_disable_button!.addEventListener("click", async function () {
        await Highlight_Important_Notifications_Setting.disable();
        highlight_important_notifications_disable_button!.classList.add("selected");
        highlight_important_notifications_enable_button!.classList.remove("selected");
    });

    if (Browser_Info.IS_FIREFOX) {
        // when using input[type="color"] firefox launches the native colour picker of the OS
        // which removes focus from the extension popup and the extension popup is destroyed
        // so when the user picks the colour there is nowhere for the colour to go
        // use the old rgb custom slider colour picker for firefox
        // this issue does not happen in the extension options menu
        // future work - maybe use input[type="color"] in the options menu, maybe get a better alternate colour picker

        highlight_colour_input!.disabled = true;

        async function change_highlight_colour() {
            let highlight_colour_red_part = parseInt(alternate_highlight_colour_red_part_input!.value)
                .toString(16)
                .padStart(2, "0");
            let highlight_colour_green_part = parseInt(alternate_highlight_colour_green_part_input!.value)
                .toString(16)
                .padStart(2, "0");
            let highlight_colour_blue_part = parseInt(alternate_highlight_colour_blue_part_input!.value)
                .toString(16)
                .padStart(2, "0");

            let new_highlight_color = "#" + highlight_colour_red_part + highlight_colour_green_part + highlight_colour_blue_part;

            // use the disabled input[type="color"] to show the current highlight colour
            highlight_colour_input!.value = new_highlight_color;
            await Highlight_Colour_Setting.set_value(new_highlight_color);
        }
        alternate_highlight_colour_red_part_input!.addEventListener("input", async function () {
            await change_highlight_colour();
        });
        alternate_highlight_colour_green_part_input!.addEventListener("input", async function () {
            await change_highlight_colour();
        });
        alternate_highlight_colour_blue_part_input!.addEventListener("input", async function () {
            await change_highlight_colour();
        });
    } else {
        highlight_colour_input!.addEventListener("input", async function () {
            await Highlight_Colour_Setting.set_value(highlight_colour_input!.value);
        });

        alternate_colour_input_section!.style.display = "none";
    }

    // initialize values
    if (await Restructure_Notifications_Setting.is_enabled()) {
        restructure_notifications_enable_button!.classList.add("selected");
    } else {
        restructure_notifications_disable_button!.classList.add("selected");
    }

    if (await Highlight_Important_Notifications_Setting.is_enabled()) {
        highlight_important_notifications_enable_button!.classList.add("selected");
    } else {
        highlight_important_notifications_disable_button!.classList.add("selected");
    }

    let current_highlight_colour = (await Highlight_Colour_Setting.get_value()) as string;
    highlight_colour_input!.value = current_highlight_colour;

    // initialize even if they will not be used
    let highlight_colour_red_part = current_highlight_colour.substring(1, 3);
    let highlight_colour_green_part = current_highlight_colour.substring(3, 5);
    let highlight_colour_blue_part = current_highlight_colour.substring(5, 7);
    alternate_highlight_colour_red_part_input!.value = parseInt(highlight_colour_red_part, 16).toString();
    alternate_highlight_colour_green_part_input!.value = parseInt(highlight_colour_green_part, 16).toString();
    alternate_highlight_colour_blue_part_input!.value = parseInt(highlight_colour_blue_part, 16).toString();
});
