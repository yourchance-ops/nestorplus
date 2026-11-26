import * as types from "./action_types";
import {push} from "react-router-redux";
import {RSAA} from "redux-api-middleware";

const defaultHeaders = { 'Content-Type': 'application/json', 'Accept': 'application/json' };

export const createGame = (id) => {

    return {
        [RSAA]: {
            endpoint: `${process.env.API_HOST}/app/api/v1/create`,
            method: 'POST',
            body: JSON.stringify({id: id}),
            headers: defaultHeaders,
            types: [
                types.CREATE_GAME,
                types.CREATE_GAME_SUCCESS,
                types.CREATE_GAME_ERROR
            ],
            credentials: 'same-origin'
        }
    };

};

export const loadGameState = () => {

    return {
        [RSAA]: {
            endpoint: `${process.env.API_HOST}/app/api/v1/instance`,
            method: 'POST',
            headers: defaultHeaders,
            types: [
                types.LOAD_GAME_STATE,
                types.LOAD_GAME_STATE_SUCCESS,
                types.LOAD_GAME_STATE_ERROR
            ],
            credentials: 'same-origin'
        }
    };

};

function sendInputData(input) {
    return {
        [RSAA]: {
            endpoint: `${process.env.API_HOST}/app/api/v1/input`,
            method: 'POST',
            body: JSON.stringify(input),
            headers: defaultHeaders,
            types: [
                types.SEND_INPUT,
                types.SEND_INPUT_SUCCESS,
                types.SEND_INPUT_ERROR
            ],
            credentials: 'same-origin'
        }
    };
}

export const sendInput = (input) => {
    return function (dispatch, getState) {
        if (!getState().gameState.sendingInput) {
            return dispatch(sendInputData(input))
        }
    }
};

export const loadLeaderboard = (input) => {

    return {
        [RSAA]: {
            endpoint: `${process.env.API_HOST}/app/api/v1/leaderboard`,
            method: 'POST',
            headers: defaultHeaders,
            types: [
                types.LOAD_LEADERBOARD,
                types.LOAD_LEADERBOARD_SUCCESS,
                types.LOAD_LEADERBOARD_ERROR
            ],
            credentials: 'same-origin'
        }
    };

};

export const initDnd = (targets) => {
    return { type: types.INIT_DND, targets: targets }
};

export const moveDnd = (to_id, option) => {
    return { type: types.MOVE_DND, to_id: to_id, option: option }
};

export const modalShow = (modalType) => {
    return { type: types.MODAL_SHOW }
};

export const modalHide = () => {
    return { type: types.MODAL_HIDE }
};

export const modalAction = (state) => {
    return { type: types.MODAL_ACTION, state: state }
};
