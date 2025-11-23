import { type JwtPayload, jwtDecode } from 'jwt-decode';

interface JwtTokenResponseExtended extends JwtPayload {
  role: string;
}

export function decodeToken(token: string) {
  const response: JwtTokenResponseExtended = jwtDecode(token);

  return response;
}
