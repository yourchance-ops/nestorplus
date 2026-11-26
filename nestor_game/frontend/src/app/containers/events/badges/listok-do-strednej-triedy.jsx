import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import TaskContainer from "../../task-container";
import {sendInput} from "../../../actions";
import * as images from "../../../helpers/images";

class ListokDoStrednejTriedy extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={images.badgeEventImage(this.props.event['type'])}/>
                            </div>
                            <h1>Lístek do střední třídy</h1>
                            <div className='footer'>
                                <span>Rodinu jsi v klidu provedl rozbouřenými vodami finančních nástrah.</span>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({type: 'dismiss'}) }}>Pokračovat</button>
                    </div>
                </div>
            </div>
        );
    }
}

ListokDoStrednejTriedy.propTypes = {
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

export default connect(mapStateToProps, matchDispatchToProps)(ListokDoStrednejTriedy);