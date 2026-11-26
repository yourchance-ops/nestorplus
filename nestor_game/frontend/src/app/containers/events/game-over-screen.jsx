import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import TaskContainer from "../task-container";
import StatsTable from "../stats-table";
import {createGame} from "../../actions";

class GameOverScreen extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={require('images/icons/game-result/failure.png')}/>
                            </div>
                            <h1>Au! Tohle ti nevyšlo</h1>
                            <p className='subtitle'>Zřejmě se ti nepodařilo pohlídat rozpočet, spokojenost, nebo svou vlastní energii.</p>
                            <StatsTable savings={this.getStat('savings',0)} energy={this.getStat('energy',0)} happiness={this.getStat('happiness',0)} />
                            <hr/>
                            <div className='footer'>
                                <span>Nezoufej, tohle je jenom hra, narozdíl od skutečního života si to můžeš vyskoušet ještě jednou, dva krát, nebo i třicet krát.</span>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-block btn-green' onClick={() => this.props.createGame(1)}>Hrát znovu</button>
                    </div>
                </div>
            </div>
        );
    }
}

GameOverScreen.propTypes = {
};

function mapStateToProps(state, ownProps) {
    return {
        gameState: state.gameState.state,
        event: ownProps.event,
        sendingInput: state.gameState.sendingInput
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        createGame: createGame
    }, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(GameOverScreen));