import React from "react";
import PropTypes from "prop-types";
import { DragSource } from 'react-dnd';
import {ItemTypes} from "./item-types";
import ReactDOM from 'react-dom';

const optionSource = {
    beginDrag(props, monitor, component) {
        let element = ReactDOM.findDOMNode(component);
        const { width, height } = element.getBoundingClientRect();

        return {
            option: props.option,
            width: width,
            height: height
        };
    },

    endDrag(props) {
        props.onDragEnd();
    }
};

function collect(connect, monitor) {
    return {
        connectDragSource: connect.dragSource(),
        isDragging: monitor.isDragging()
    }
}

class DndOption extends React.Component {
    render() {
        const { connectDragSource, isDragging } = this.props;

        return connectDragSource(
            <button type='button' className={`dnd-option ${this.props.selected ? 'isSelected' : ''}`}
                    aria-pressed={this.props.selected} onClick={() => this.props.onSelect(this.props.option)}
                    style={{opacity: isDragging ? 0 : 1}}>
                {this.props.option.text}
            </button>
        );
    }
}

DndOption.propTypes = {
    connectDragSource: PropTypes.func.isRequired,
    isDragging: PropTypes.bool.isRequired,
    option: PropTypes.object.isRequired,
    selected: PropTypes.bool.isRequired,
    onSelect: PropTypes.func.isRequired,
    onDragEnd: PropTypes.func.isRequired
};

export default DragSource(ItemTypes.DND_OPTION, optionSource, collect)(DndOption);
