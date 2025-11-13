import { ValidationStrategy } from "../Validator";

export class NumberStrategy implements ValidationStrategy {
    constructor(private min?: number, private max?: number) {}

    validate(value: any): boolean {
        if (typeof value !== "number") return false;
        if (this.min !== undefined && value < this.min) return false;
        if (this.max !== undefined && value > this.max) return false;
        return true;
    }

    getErrorMessage(): string {
        return "Valeur numérique invalide.";
    }
}
