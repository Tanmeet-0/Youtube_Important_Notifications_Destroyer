#! /bin/bash

npm install
npm run build

folder_name="dist"

if [ -d "${folder_name}" ]; then
    rm "${folder_name}" -rf
fi

mkdir "${folder_name}"
cp "./manifest.json" "${folder_name}/"
cp -r "./pages" "${folder_name}/"
cp -r "./styles" "${folder_name}/"
cp -r "./scripts" "${folder_name}/"
cp -r "./icons" "${folder_name}/"