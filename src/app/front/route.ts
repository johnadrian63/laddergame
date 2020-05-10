import * as _ from "lodash";
export const PLAY_VIEW_ROUTE = "play/view";

export const isRoute = (route: string, routeToMatch: string): boolean => {
    return _.includes(route, routeToMatch);
};


