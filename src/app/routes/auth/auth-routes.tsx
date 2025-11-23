import { Navigate, Route, Routes } from 'react-router';

import { SigninRoute } from '@/app/routes/auth/signin';

export function AuthRoutes() {
  return (
    <Routes>
      <Route path="sign-in" element={<SigninRoute />} />
      <Route path="*" element={<Navigate replace to="../sign-in" />} />
    </Routes>
  );
}
