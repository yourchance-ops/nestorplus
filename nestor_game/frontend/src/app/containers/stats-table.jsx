import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";

class StatsTable extends React.Component {

    renderSign(value) {
        if (value > 0)
        {
            return '+ ';
        } else if (value < 0) {
            return '- ';
        } else {
            return '';
        }
    }

    renderSavings(savings) {
        if (!savings) return '';

        return (
            <div className='col'>
                <img className='icon' src={require('images/icons/money/small.png')}/>
                <div className='small'>Úspory</div>
                <div className='font-weight-bold'>{this.renderSign(savings)}{Math.abs(savings)} Kč</div>
            </div>);
    }

    renderHappiness(happiness) {
        if (!happiness) return '';

        return (
            <div className='col'>
                <img className='icon' src={require('images/icons/happiness/small.png')}/>
                <div className='small'>Spokojenost</div>
                <div className='font-weight-bold'>{this.renderSign(happiness)}{Math.abs(happiness)} %</div>
            </div>);
    }

    renderEnergy(energy) {
        if (!energy) return '';

        return (
            <div className='col'>
                <img className='icon' src={require('images/icons/energy/small.png')}/>
                <div className='small'>Fyz. energie</div>
                <div className='font-weight-bold'>{this.renderSign(energy)}{Math.abs(energy)} %</div>
            </div>);
    }

    render () {
        const { savings, energy, happiness } = this.props;
        return (
            <div className='row stats-row'>
                <div className='col-1'/>
                { this.renderSavings(savings) }
                { this.renderHappiness(happiness) }
                { this.renderEnergy(energy) }
                <div className='col-1'/>
            </div>
        );
    }
}

StatsTable.propTypes = {
    savings: PropTypes.number,
    happiness: PropTypes.number,
    energy: PropTypes.number
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({}, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(StatsTable);