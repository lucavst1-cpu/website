/**
 * Shared handle on the hero's heat field, so the scroll journey can cool it
 * without the Hero component and the journey script knowing about each other.
 * Vite gives both importers the same module instance.
 */
export const field = { instance: null };
