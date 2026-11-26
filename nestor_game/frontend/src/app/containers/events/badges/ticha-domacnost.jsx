import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import TaskContainer from "../../task-container";
import {sendInput} from "../../../actions";
import * as images from "../../../helpers/images";
import StatsTable from "../../stats-table";

class TichaDomacnost extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={images.badgeEventImage(this.props.event['type'])}/>
                            </div>
                            <h1>Tichá domácnost</h1>
                            <p className='subtitle'>Dej si pozor na spokojenost. Poslední dobou se ti rodinné soužití nedaří.</p>
                            <div className='footer'>
                                <StatsTable energy={-10}/>
                            </div>
                        </div>

                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({type: 'dismiss'}) }}>Pokračovat</button>
                    </div>
                </div>
            </div>
        );
    }
}

TichaDomacnost.propTypes = {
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
        sendInput: sendInput
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(TichaDomacnost);