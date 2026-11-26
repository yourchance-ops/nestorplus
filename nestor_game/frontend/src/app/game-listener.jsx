import { push } from 'react-router-redux'
import {modalShow} from "./actions";
import * as types from "./actions/action_types";
import * as ReactGA from "react-ga";

let currentState;
let reduxStore;

function handleChange() {
    let previousState = currentState;
    currentState = reduxStore.getState().gameState.state;

    if (!currentState)
        return;

    let currentNode = currentState['current_node'];

    let previousEvent = previousState ? previousState['events'].find((event) => { return event.active; }) || null : null;
    let activeEvent = currentState['events'].find((event) => { return event.active; }) || null;

    if (activeEvent) {
        switch (activeEvent.kind) {
            case 'screen':
                return reduxStore.dispatch(push(`/game/event`));
        }
    }

    if (currentNode) {
        switch (currentNode['type']) {
            case 'Game::Nodes::PickGoal':
                reduxStore.dispatch(push(`/game/screen/pick-goal`));
                break;

            case 'Game::Nodes::Screen':
                let screenName = currentNode['properties']['id'];
                reduxStore.dispatch(push(`/game/screen/${screenName}`));
                break;

            case 'Game::Nodes::ScreenMonthSummary':
                reduxStore.dispatch(push(`/game/screen/month-summary`));
                break;

            case 'Game::Nodes::ScreenMonthBegin':
                reduxStore.dispatch(push(`/game/screen/month-begin`));
                break;

            case 'Game::Nodes::Task':
                reduxStore.dispatch(push(`/game/task`));
                break;

            case 'Game::Nodes::TaskPick':
                reduxStore.dispatch(push(`/game/task-pick`));
                break;

            case 'Game::Nodes::EndGame':
                reduxStore.dispatch(push(`/game/end`));
                break;

            default:
                break;
        }
    }
}

export default function subscribe(store) {
    reduxStore = store;
    reduxStore.subscribe(handleChange);
};
