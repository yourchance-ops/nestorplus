import React from "react";
import PropTypes from "prop-types";
import { DropTarget } from 'react-dnd';
import {ItemTypes} from "./item-types";
import DndOption from './dnd-option';

const optionTarget = {
    canDrop(props, monitor) {
        return props.option === null
    },

    drop(props, monitor) {
        props.moveDnd(props.target_id, monitor.getItem().option);
    }
};

function collect(connect, monitor) {
    return {
        connectDropTarget: connect.dropTarget(),
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop()
    }
}

class DndTarget extends React.Component {
    render() {
        const { connectDropTarget, isOver, canDrop, option, selectedOption, target_id } = this.props;
        const available = option === null && selectedOption !== null;
        const selectTarget = () => this.props.onSelectTarget(target_id);

        return connectDropTarget(
            <div className={`dnd-target ${isOver && canDrop ? 'isOver' : ''} ${available ? 'isAvailable' : ''}`}
                 role={option === null ? 'button' : undefined}
                 tabIndex={available ? 0 : undefined}
                 aria-label={option === null ? this.props.label : undefined}
                 aria-disabled={option === null ? !available : undefined}
                 onClick={option === null ? selectTarget : undefined}
                 onKeyDown={event => {
                     if (available && (event.key === 'Enter' || event.key === ' ')) {
                         event.preventDefault();
                         selectTarget();
                     }
                 }}>
                {option ? <DndOption option={option} selected={selectedOption === option}
                                     onSelect={this.props.onSelectOption} onDragEnd={this.props.onDragEnd}/> : ''}
                {this.props.children}
                {this.props.text}
            </div>
        );
    }
}

DndTarget.propTypes = {
    connectDropTarget: PropTypes.func.isRequired,
    isOver: PropTypes.bool.isRequired,
    canDrop: PropTypes.bool.isRequired,
    option: PropTypes.object,
    selectedOption: PropTypes.object,
    label: PropTypes.string.isRequired,
    onSelectOption: PropTypes.func.isRequired,
    onSelectTarget: PropTypes.func.isRequired,
    onDragEnd: PropTypes.func.isRequired,
    moveDnd: PropTypes.func,
    target_id: PropTypes.string.isRequired
};

export default DropTarget(ItemTypes.DND_OPTION, optionTarget, collect)(DndTarget);
