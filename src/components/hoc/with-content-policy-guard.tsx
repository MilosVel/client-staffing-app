export function WithContentPolicyGuard({
  isPolicyValid,
  children,
}: {
  children: React.ReactNode;
  isPolicyValid: boolean | undefined;
}) {
  if (isPolicyValid) {
    return children;
  }

  if (typeof isPolicyValid === 'undefined' || !isPolicyValid) {
    return null;
  }
}
