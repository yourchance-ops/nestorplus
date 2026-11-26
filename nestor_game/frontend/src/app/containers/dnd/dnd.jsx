import React from "react";
import PropTypes from "prop-types";
import { DragDropContext } from 'react-dnd';
import TouchBackend from 'react-dnd-touch-backend';
import DndTarget from './dnd-target';
import {connect} from "react-redux";
import {initDnd, moveDnd} from "../../actions";
import {bindActionCreators} from "redux";
import DndDragPreview from './dnd-drag-preview';

class Dnd extends React.Component {

    constructor(props) {
        super(props);
        this.state = { selectedOption: null };
        this.handleSelectOption = this.handleSelectOption.bind(this);
        this.handleSelectTarget = this.handleSelectTarget.bind(this);
        this.handleMove = this.handleMove.bind(this);
        this.handleDragEnd = this.handleDragEnd.bind(this);
    }

    componentDidUpdate(prevProps) {
        if (prevProps.dnd !== this.props.dnd) {
            this.props.setSelectedAnswer(this.completeDndAnswer(this.props.dnd));
        }
    }

    handleSelectOption(option) {
        this.setState({ selectedOption: this.state.selectedOption === option ? null : option });
    }

    handleSelectTarget(targetId) {
        if (this.state.selectedOption) {
            this.handleMove(targetId, this.state.selectedOption);
        }
    }

    handleMove(targetId, option) {
        if (this.props.dnd[targetId] === null) {
            this.props.moveDnd(targetId, option);
            this.setState({ selectedOption: null });
        }
    }

    handleDragEnd() {
        this.setState({ selectedOption: null });
    }

    completeDndAnswer(dnd) {
        let answerArray = [];
        let keys = Object.keys(dnd).sort();

        if (keys.length === 0)
            return null;

        keys.forEach((key) => {
            if (key.startsWith('answer_target')) {
                answerArray.push(null);
            }
        });

        keys.forEach((key,index) => {
            if (key.startsWith('answer_target')) {
                if (dnd[key]) {
                    let arrayIndex = dnd[key]['properties']['order']-1;
                    answerArray[arrayIndex] = index + 1;
                }
            }
        });

        return ( answerArray.findIndex((item) => { return item === null }) === -1 ? answerArray : null )
    }

    sortedOptions() {
        return this.props.options.slice().sort((a, b) => a.id - b.id);
    }

    componentDidMount() {
        let targets = {};
        let index = 0;

        let sortedOptions = this.sortedOptions();

        for (let option of sortedOptions) {
            targets[`option_target_${index}`] = option;
            index++;
        }

        index = 0;

        for (let option of sortedOptions) {
            targets[`answer_target_${index}`] = null;
            index++;
        }

        this.props.initDnd(targets);
    }

    componentWillUnmount() {
        this.props.initDnd({});
    }

    renderBaseTargets() {
        return Object.keys(this.props.dnd).sort().map((key) => {
            if (key.startsWith('option_target_')) return (
                <DndTarget key={key} {...this.targetProps(key)} label='Vrátit vybraný text do nabídky'/>
            );
        });
    }

    renderAnswerTargets() {
        let index = 0;
        const options = this.sortedOptions();
        return Object.keys(this.props.dnd).sort().map((key) => {
            if (key.startsWith('answer_target_')) {
                let text = options[index]['properties']['slot'];
                index++;
                return (
                    <DndTarget key={key} {...this.targetProps(key)} label={text}>
                        <p>{text}</p>
                    </DndTarget>
                );
            }
        });
    }

    targetProps(key) {
        return {
            option: this.props.dnd[key],
            selectedOption: this.state.selectedOption,
            moveDnd: this.handleMove,
            onSelectOption: this.handleSelectOption,
            onSelectTarget: this.handleSelectTarget,
            onDragEnd: this.handleDragEnd,
            target_id: key
        };
    }

    render() {
        return (
            <React.Fragment>
                <p className='dnd-instructions'>Přetáhněte text na odpovídající pole, nebo na text klepněte a potom klepněte na prázdné pole.</p>
                <div className='row dnd-row'>
                    <div className='col-lg-6'>
                        {this.renderBaseTargets()}
                    </div>
                    <div className='col-lg-6 answers'>
                        {this.renderAnswerTargets()}
                    </div>
                    <DndDragPreview width={0} height={0}/>
                </div>
            </React.Fragment>
        );
    }
}

Dnd.propTypes = {
    options: PropTypes.arrayOf(PropTypes.object).isRequired,
    answers: PropTypes.number.isRequired,
    setSelectedAnswer: PropTypes.func.isRequired
};

function mapStateToProps(state,ownProps) {
    return {
        options: ownProps.options,
        dnd: state.dnd,
        setSelectedAnswer: ownProps.setSelectedAnswer
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        initDnd: initDnd,
        moveDnd: moveDnd
    }, dispatch);
}

export default connect(mapStateToProps,  matchDispatchToProps)(DragDropContext(TouchBackend({ enableMouseEvents: true, touchSlop: 8 }))(Dnd));
