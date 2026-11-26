import * as types from '../actions/action_types';

const initState = {
    targets: {}
};

export default function DndReducer (state = initState, action) {

    switch (action.type)
    {
        case types.INIT_DND:
            return action.targets;

        case types.MOVE_DND:
            let removeKey = Object.keys(state).find(key => { return state[key] === action.option });

            return Object.assign({}, state, {
                [removeKey]: null,
                [action.to_id]: action.option
            });

        default:
            return state;
    }

}
