import { UserMenu } from "@/components/layout/UserMenu";

export default function UserMenuDemo() {
  return (
    <div className="flex h-72 items-start justify-end gap-8 rounded-lg border border-[color:var(--line-1)] p-4">
      <span data-capture-trigger className="contents"><UserMenu name="Ana Souza" role="Admin" email="ana@exemplo.com" onSignOut={() => {}} /></span>
      <UserMenu name="Bruno" role="Editor" onSignOut={() => {}} signOutLabel="Encerrar sessão" />
    </div>
  );
}
