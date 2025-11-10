import { listAppAccess } from "src/utils/app-access-list";

const random_icon = [
  `/assets/icons/workspaces/logo-1.webp`,
  `/assets/icons/workspaces/logo-2.webp`,
  `/assets/icons/workspaces/logo-3.webp`,
  `/assets/icons/workspaces/logo-4.webp`,
  `/assets/icons/workspaces/logo-5.webp`,
  `/assets/icons/workspaces/logo-6.webp`
];

export const _workspaces = (listAppAccess() || []).map((workspace: any, index: number) => ({
  ...workspace,
  logo: random_icon[index % random_icon.length],
}));
