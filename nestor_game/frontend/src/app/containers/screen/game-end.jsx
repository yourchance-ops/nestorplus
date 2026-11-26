import React from "react"
import {connect} from "react-redux";
import TaskContainer from "../task-container";

import Dashboard from './game-end/dashboard';
import Failed from './game-end/failed';

class EndGame extends TaskContainer {

    render () {
        let result = this.getGameProperty('state');

        if (result === 'failed') {
            return <Failed/>;
        }

        return <Dashboard/>;
    }
}

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

export default connect(mapStateToProps)(EndGame);
