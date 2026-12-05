#! /bin/bash

file_name="Youtube_Important_Notifications_Destroyer_Source_Code"
7z a "${file_name}.zip" "./build_instructions.md" "./manifest.json" "./pages" "./styles" "./src" "./icons" "./package.json" "./package-lock.json" "./tsconfig.json" "./webpack.config.js" "./build_script.sh"
7z rn "${file_name}.zip" "build_instructions.md" "README.md"