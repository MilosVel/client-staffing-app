import { APIProvider } from '@vis.gl/react-google-maps';

const API_KEY = import.meta.env.VITE_APP_GOOGLE_API_KEY as string;

export function WithGoogleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <APIProvider apiKey={API_KEY}>{children}</APIProvider>;
}
