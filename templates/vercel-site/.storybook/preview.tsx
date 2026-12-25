import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

document.documentElement.classList.add(...fontVariables.split(" "), "antialiased");

const preview: Preview = {
  parameters: {
    layout: "padded",
    // The page ground comes from the body's surface token
    backgrounds: { disable: true },
    a11y: { test: "error" },
    nextjs: { appDirectory: true },
  },
};

export default preview;
