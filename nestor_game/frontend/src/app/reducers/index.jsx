import {combineReducers} from 'redux';
import { routerReducer } from 'react-router-redux';
import GameStateReducer from "./game-state-reducer";
import DndReducer from "./dnd-reducer";
import LeaderboardReducer from "./leaderboard-reducer";


const allReducers = combineReducers({
    router: routerReducer,
    gameState: GameStateReducer,
    dnd: DndReducer,
    leaderboard: LeaderboardReducer
});

export default allReducers
