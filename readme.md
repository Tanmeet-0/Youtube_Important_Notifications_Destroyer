# Youtube Important Notifications Destroyer

A browser extension that deletes the useless important notifications section in youtube notifications panel,  
then combines important notifications with other notifications in newest to oldest order.  
The important notifications can be highlighted when combined with other notifications.  
The highlight colour for important notifications is changeable.

Built using Typescript for the restructuring logic, Webpack for the bundler and npm for managing packages.

Button and Input elements styling thanks to [https://antvil.github.io/css-sos/index.html](https://antvil.github.io/css-sos/index.html)

## Available On

- Chrome Web Store: [https://chromewebstore.google.com/detail/bjobiiodonihbengfmfdnfhncifcjidc](https://chromewebstore.google.com/detail/bjobiiodonihbengfmfdnfhncifcjidc)
- Firefox Add-ons: [https://addons.mozilla.org/firefox/addon/youtube-important-destroyer/](https://addons.mozilla.org/firefox/addon/youtube-important-destroyer/)
- Edge Add-ons: [https://microsoftedge.microsoft.com/addons/detail/oaofcebedcndmcgakfkjhkenigjbpdhh](https://microsoftedge.microsoft.com/addons/detail/oaofcebedcndmcgakfkjhkenigjbpdhh)

## To Develop Locally

1. Install Node.js and npm.

2. Clone this repository.

3. In the repository folder, run this in the command line to install all the dependencies.

```shell
npm install
```

4. Extensions can only made using javascript files, run this in the command line to generate the javascript files from the typescript source files for the extension.

```shell
npm run build
```

5. Follow your preferred browser's guide on how to load an extension for debugging.

6. After making any changes, make sure to run the build command and then reload the extension to see your changes reflected in the browser.

## TODO

- add keyboard shortcuts for settings
- add internationalization
- maybe publish on more browsers
- eventually make a system for easier cross browser development and release
