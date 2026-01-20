export class TestDataGenerator {
  static generateEmail(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `testuser${timestamp}${random}@example.com`;
  }

  static generatePassword(): string {
    return 'TestPassword123!';
  }

  static generateShippingAddress() {
    return {
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
      phone: '5551234567'
    };
  }

  static getTestCardDetails() {
    return {
      cardNumber: '4242424242424242',
      expiry: '12/27',
      cvc: '123'
    };
  }
}
