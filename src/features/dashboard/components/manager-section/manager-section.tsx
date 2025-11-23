import type { IManager } from '@/api/company/dto/auth-dto';

type ManagerSectionProps = {
  manager: IManager | undefined;
};

export function ManagerSection({ manager }: ManagerSectionProps) {
  return (
    <div className="my-4">
      <h1>Hello, {manager?.full_name}</h1>
      <p>This is your dashboard, let&#39;s start from here!</p>
    </div>
  );
}
