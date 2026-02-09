import { Logger } from './Logger';

export class DataGenerator {
    private static logger: Logger = Logger.create('DataGenerator');

    /**
     * Generate random string
     */
    static generateRandomString(length: number = 10): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    /**
     * Generate random email
     */
    static generateRandomEmail(): string {
        const username = this.generateRandomString(8);
        const domain = ['test.com', 'example.com', 'automation.com'];
        const randomDomain = domain[Math.floor(Math.random() * domain.length)];
        return `${username}@${randomDomain}`;
    }

    /**
     * Generate random number within range
     */
    static generateRandomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Generate random password
     */
    static generateRandomPassword(length: number = 12): string {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        let password = '';
        password += uppercase.charAt(Math.floor(Math.random() * uppercase.length));
        password += lowercase.charAt(Math.floor(Math.random() * lowercase.length));
        password += numbers.charAt(Math.floor(Math.random() * numbers.length));
        password += symbols.charAt(Math.floor(Math.random() * symbols.length));

        const allChars = uppercase + lowercase + numbers + symbols;
        for (let i = password.length; i < length; i++) {
            password += allChars.charAt(Math.floor(Math.random() * allChars.length));
        }

        // Shuffle password
        return password
            .split('')
            .sort(() => Math.random() - 0.5)
            .join('');
    }

    /**
     * Generate random phone number
     */
    static generateRandomPhone(format: string = '(XXX) XXX-XXXX'): string {
        return format.replace(/X/g, () => Math.floor(Math.random() * 10).toString());
    }

    /**
     * Generate random UUID
     */
    static generateUUID(): string {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
        });
    }

    /**
     * Generate timestamp
     */
    static generateTimestamp(): string {
        return new Date().toISOString();
    }

    /**
     * Generate random date within range
     */
    static generateRandomDate(startDate: Date, endDate: Date): Date {
        return new Date(
            startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime())
        );
    }

    /**
     * Generate test data object
     */
    static generateTestUser(): {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phone: string;
    } {
        return {
            email: this.generateRandomEmail(),
            password: this.generateRandomPassword(),
            firstName: `User_${this.generateRandomString(5)}`,
            lastName: `Test_${this.generateRandomString(5)}`,
            phone: this.generateRandomPhone(),
        };
    }

    /**
     * Generate product data
     */
    static generateProduct(): {
        id: string;
        name: string;
        price: number;
        quantity: number;
        sku: string;
    } {
        return {
            id: this.generateUUID(),
            name: `Product_${this.generateRandomString(8)}`,
            price: this.generateRandomNumber(10, 1000),
            quantity: this.generateRandomNumber(1, 100),
            sku: `SKU_${this.generateRandomString(6).toUpperCase()}`,
        };
    }

    /**
     * Shuffle array
     */
    static shuffleArray<T>(array: T[]): T[] {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Generate random from array
     */
    static getRandomFromArray<T>(array: T[]): T {
        return array[Math.floor(Math.random() * array.length)];
    }
}
