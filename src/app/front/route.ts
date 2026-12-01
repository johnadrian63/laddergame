import { includes } from "lodash-es";

export const PLAY_ROOT_VIEW_ROUTE = "play";
export const PLAY_VIEW_ROUTE = `${PLAY_ROOT_VIEW_ROUTE}/view`;
export const PLAY_START_VIEW_ROUTE = `${PLAY_ROOT_VIEW_ROUTE}/start`;

export const isRoute = (route: string, routeToMatch: string): boolean => {
    return includes(route, routeToMatch);
};
