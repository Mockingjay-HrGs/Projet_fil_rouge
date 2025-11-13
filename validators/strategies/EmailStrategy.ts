import { ValidationStrategy } from "../Validator";

export class EmailStrategy implements ValidationStrategy {
    validate(value: any): boolean {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return typeof value === "string" && regex.test(value);
    }

    getErrorMessage(): string {
        return "Email invalide.";
    }
}
