export interface UserCredentials {
  email: string;
  password: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zipCode: string;
  phone: string;
}

export interface CardDetails {
  cardNumber: string;
  expiry: string;
  cvc: string;
}
