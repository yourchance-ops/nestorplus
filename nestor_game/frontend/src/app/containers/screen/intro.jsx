import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {sendInput} from "../../actions";
import * as layout from '../../helpers/layout';
import { CSSTransition } from "react-transition-group";

class Intro extends React.Component {

    constructor(props) {
        super(props);
        this.state = {screenNo: 0};
    }

    layoutClass() {
        return layout.defaultLayoutClass();
    }

    renderScreen() {
        switch (this.state.screenNo) {
            case 0:
                return this.renderScreenFirst();

            case 1:
                return this.renderScreenSecond();

            case 2:
                return this.renderScreenThird();
        }
    }

    renderScreenFirst() {
        return (
            <div>
                <div className='click-overlay' onClick={() => this.nextScreen()}/>
                <div className='intro container'>
                    <div className='row'>
                        <div className={this.layoutClass()}>
                            <h2 className='display-2 text-primary'>Prožijete 12 měsíců.</h2>
                            <p className='instructions'>Je začátek roku.</p>
                            <p className='instructions'>Potřebujete pořádně promyslet, jak tímhle rokem probruslit bez větších škrábanců.</p>
                            <p className='instructions'>Tato hra je optimalizovaná pro stolní počítače a notebooky. Na mobilních zařízeních nemusí být hratelná.</p>
                            <span className='link small text-primary font-weight-bold' onClick={() => this.nextScreen()}>Klikněte kamkoli pro pokračování</span>
                            <span className='link small text-normal' onClick={() => this.nextNode()}>Přeskočit intro</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    renderScreenSecond() {
        return (
            <div>
                <div className='click-overlay' onClick={() => this.nextScreen()}/>
                <div className='intro container'>
                    <div className='row'>
                        <div className={this.layoutClass()}>
                            <h2 className='display-2 text-primary'>Život nám někdy přinese nečekané situace a starosti. Je na nás, jak se s nimi vypořádáme.</h2>
                            <p className='instructions'>Budete řešit svou domácnost, přivýdělky i strýčka náhodu. Vaše rozhodnutí ovlivní tři klíčové hodnoty:</p>
                            <div className='row'>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/money/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Peníze</p>
                                            <p>Máte jenom omezené prostředky. Dobře zvažte, jak s nimi naložíte.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/happiness/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Spokojenost</p>
                                            <p>Na vás záleží, jestli budete mít tichou domácnost nebo pohodu, i jak budete spokojeni sami se sebou.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/energy/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Energie</p>
                                            <p>Nejste superhrdinové, vaše životní energie je již omezená. Pozor na to!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br/>
                            <span disabled={this.props.sendingInput} className='link small text-primary font-weight-bold' onClick={() => this.nextScreen()}>Klikněte kamkoli pro pokračování</span>
                            <span disabled={this.props.sendingInput} className='link small text-normal' onClick={() => this.nextNode()}>Přeskočit intro</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    renderScreenThird() {
        return (
            <div>
                <div className='click-overlay' onClick={() => this.nextNode()}/>
                <div className='intro container'>
                    <div className='row'>
                        <div className={this.layoutClass()}>
                            <h2 className='display-2 text-primary'>Spravujte rozpočet rozumně a plánujte dopředu.</h2>
                            <p className='instructions'>Na začátku každého měsíce vám přijde na účet příjem, neboli dva vaše důchody a přivýdělek jednoho z vás, a odpočítají se vám fixní náklady na život, jako je nájem, elektřina nebo plyn. Svými rozhodnutími si můžete finančně přilepšit, nebo taky zvýšit svoje životní náklady.</p>
                            <div className='row'>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/income/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Příjem</p>
                                            <p>Přijde vám na začátku každého měsíce. Ve hře počítáme s částkou 44 000 Kč.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/expense/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Nutné výdaje</p>
                                            <p>Peníze, které musíte zaplatit děj se co děj. Jde o náklady na bydlení, energie, telefony, internet a náklady na auto a dopravu.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <div className='row'>
                                        <div className='col-4 col-lg-12 center-md-down'>
                                            <img width='96' src={require('images/icons/money/medium.png')}/>
                                        </div>
                                        <div className='col-8 col-lg-12'>
                                            <p className='font-weight-bold'>Zůstatek</p>
                                            <p>Z toho, co vám zůstane, můžete řešit situace, které se vám v daný měsíc přihodí, nebo šetřit do budoucna.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br/>
                            <span disabled={this.props.sendingInput} className='link small text-primary font-weight-bold' onClick={() => this.nextNode()}>Klikněte kamkoli pro pokračování</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    nextScreen(e) {
        this.setState({...this.state, screenNo: this.state.screenNo+1 });
    }

    nextNode() {
        this.props.sendInput({input: {type: 'next'}});
    }

    render () {
        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade" key={this.state.screenNo}>
                {this.renderScreen()}
            </CSSTransition>
        );
    }
}

Intro.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState,
        sendingInput: state.gameState.sendingInput
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(Intro);
