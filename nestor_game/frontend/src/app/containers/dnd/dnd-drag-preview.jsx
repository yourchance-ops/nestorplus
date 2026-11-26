import { DragLayer } from 'react-dnd';
import React from "react";
import PropTypes from "prop-types"
import {ItemTypes} from "./item-types";

function collect(monitor) {

    return {
        item: monitor.getItem(),
        itemType: monitor.getItemType(),
        currentOffset: monitor.getSourceClientOffset(),
        isDragging: monitor.isDragging()
    };
}

const layerStyles = {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: 100,
    left: 0,
    top: 0,
    width: '100%',
    height: '100%'
};

function getItemStyles(props) {
    const { currentOffset } = props;
    if (!currentOffset) {
        return {
            display: 'none'
        };
    }

    const { x, y } = currentOffset;
    const transform = `translate(${x}px, ${y}px)`;
    return {
        transform: transform,
        WebkitTransform: transform,
        width: props.item.width,
        height: props.item.height
    };
}

class DndDragPreview extends React.Component {
    renderItem(type, item) {
        switch (type) {
            case ItemTypes.DND_OPTION:
                return (
                    <div className='dnd-option'>{item.option.text}</div>
                );
        }
    }

    render() {
        const { item, itemType, isDragging } = this.props;
        if (!isDragging) {
            return null;
        }

        return (
            <div style={layerStyles}>
                <div style={getItemStyles(this.props)}>
                    {this.renderItem(itemType, item)}
                </div>
            </div>
        );
    }
}

DndDragPreview.propTypes = {
    item: PropTypes.object,
    itemType: PropTypes.string,
    currentOffset: PropTypes.shape({
        x: PropTypes.number.isRequired,
        y: PropTypes.number.isRequired
    }),
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    isDragging: PropTypes.bool.isRequired
};

export default DragLayer(collect)(DndDragPreview);
