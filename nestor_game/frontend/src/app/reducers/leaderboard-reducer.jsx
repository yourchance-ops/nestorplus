import * as types from '../actions/action_types';

const initState = {
    current: null,
    list: [],
    loading: false,
    loadingError: false
};

export default function LeaderboardReducer (state = initState, action) {

    switch (action.type)
    {
        case types.LOAD_LEADERBOARD:
            return {...initState, loading: true };

        case types.LOAD_LEADERBOARD_SUCCESS:
            return {...initState, list: action.payload['list'], current: action.payload['current']};

        case types.LOAD_LEADERBOARD_ERROR:
            return {...initState, loadingError: action.payload};

        default:
            return state;
    }

}
