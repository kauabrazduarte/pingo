import { app, BrowserWindow } from "electron";
import { join } from "path";
import getDir from "./utils/getDir";

if (process.env.NODE_ENV !== "production") {
  require("electron-reload")(join(__dirname), {
    electron: require(`${__dirname}/../node_modules/electron`),
    awaitWriteFinish: true,
  });
}

let mainWindow: BrowserWindow | null = null;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 150,
    height: 150,
    x: 100,
    y: 100,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    hasShadow: false,
    webPreferences: {
      preload: join(__dirname, "preload.js"),
    },
  });

  mainWindow.loadFile(join(__dirname, getDir("renderer"), "index.html"));
  mainWindow.setIgnoreMouseEvents(true, { forward: true });
};

app.whenReady().then(createWindow);
