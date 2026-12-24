import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, ButtonLink } from "./button";

const meta = {
  title: "Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Get started" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const AsLink: Story = { render: () => <ButtonLink href="/">Go home</ButtonLink> };
