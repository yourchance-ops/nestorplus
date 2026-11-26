import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import {modalAction, modalHidden, modalHide, modalShow, sendInput} from "../actions";
import TaskContainer from "./task-container";
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

class GameModal extends TaskContainer {

    dismiss = () => {
        this.props.sendInput({input: {type: 'dismiss'}});
    };

    renderModalBody(event) {
        switch (event.type) {
            case 'Game::Events::ModalEvent':
                return (
                    <ModalBody>
                        { event.type }
                        <p>Len taky modalik...</p>
                        <button onClick={this.dismiss}>dismiss</button>
                    </ModalBody>
                );
        }
    }

    onToggle = () => {
        // console.log('ontoggle');
    };

    renderModals() {
        let firstActive = null;
        return this.props.events.map((event,index) => {
            if (event.active && firstActive === null)
                firstActive = event;

            if (event.kind === 'modal') {
                return (
                    <Modal key={index} isOpen={event.active && event === firstActive} toggle={this.onToggle} onOpened={this.onOpened} onClosed={this.onClosed}>
                        {this.renderModalBody(event)}
                    </Modal>
                );
            } else {
                return '';
            }
        });
    }

    render () {
        return (
            <div>
                {this.renderModals()}
            </div>
        );
    }
}

GameModal.propTypes = {
};

function mapStateToProps(state) {
    return {
        modal: state.gameModal,
        events: ( state.gameState.state ? state.gameState.state.events : [])
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(GameModal));
