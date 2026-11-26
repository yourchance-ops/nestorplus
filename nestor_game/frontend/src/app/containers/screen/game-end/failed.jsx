import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {createGame, sendInput} from "../../../actions";
import TaskContainer from "../../task-container";
import StatsTable from '../../stats-table';

class Failed extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className='col-md-6 mx-auto'>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={require('images/icons/game-result/failure.png')}/>
                            </div>
                            <h1>Au! Tohle ti nevyšlo</h1>
                            <p className='subtitle'>Nepodařilo se ti splnit cíl.</p>
                            <StatsTable savings={this.getStat('savings',0)} energy={this.getStat('energy',0)} happiness={this.getStat('happiness',0)} />
                            <hr/>
                            <div className='footer'>
                                <span>Nezoufej, tohle je jenom hra. Na rozdíl od skutečného života si to můžeš vyzkoušet ještě jednou, dvakrát, nebo i třicetkrát.</span>
                            </div>
                        </div>
                        <button className='btn btn-block btn-green' onClick={() => this.props.createGame(1)}>Hrát znovu</button>
                    </div>
                </div>
            </div>
        );
    }
}

Failed.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput,
        createGame: createGame
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(Failed);
