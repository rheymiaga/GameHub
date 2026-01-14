import type { JSX } from "react";

export type Card = {
    id: number;
    value: JSX.Element;
    matched: boolean;
};
