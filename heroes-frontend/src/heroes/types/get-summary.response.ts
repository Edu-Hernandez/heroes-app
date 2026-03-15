import type { Hero } from "./get-heroes.response";

export interface SummaryInformationResponse {
    totalHeroes: number;
    strongestHero: Hero;
    smartestHero: Hero;
    heroCount: number;
    villainCount: number;
}