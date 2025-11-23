export function formatAddress(address: {
  street_number: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}) {
  return `${address.street_number} ${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}
