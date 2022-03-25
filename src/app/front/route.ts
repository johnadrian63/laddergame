import { includes } from "lodash-es";
export const PLAY_VIEW_ROUTE = "play/view";

export const isRoute = (route: string, routeToMatch: string): boolean => {
    return includes(route, routeToMatch);
};
