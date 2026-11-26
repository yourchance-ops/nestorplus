import React from "react"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {createGame, loadLeaderboard} from "../../../actions";
import TaskContainer from "../../task-container";
import StatsTable from '../../stats-table';
import * as images from "../../../helpers/images";

class Dashboard extends TaskContainer {

    newGame = () => {
        this.props.createGame(1);
    };

    componentDidMount() {
        this.props.loadLeaderboard();
    }

    renderTrophy(events, type, title, text) {
        let eventIndex = events.findIndex((event) => { return event['type'] === type });

        if (eventIndex === -1) {
            return (
                <div>
                    <img className='img-fluid' src={images.badgeImage()}/>
                    <p className='title'>Zamčené</p>
                </div>
            )
        }
        else {
            return (
                <div>
                    <img className='img-fluid' src={images.badgeImage(type)}/>
                    <p className='title'>{title}</p>
                    <p className='small'>{text}</p>
                </div>
            )
        }
    }

    render() {
        let events = this.props.gameState.events;

        return (
            <div id='dashboard' className='page container'>
                <div className={this.layoutClass()}>
                    <div className='window text-center'>
                        <h2 className='display-2 text-primary'>Tvoje úspěchy</h2>
                        <p className='subtitle'>V průběhu hry se ti podařilo odemknout speciální trofeje!<br/>Schválně, jak si na tom stojíš v porovnání s ostatními?</p>
                        <p className='text-uppercase font-weight-bold small'>Stav ke konci hry</p>
                        <StatsTable savings={this.getStat('savings',0)} energy={this.getStat('energy',0)} happiness={this.getStat('happiness',0)}/>
                        <hr/>
                        <div className='row'>
                            <div className='col-5 offset-1'><div className='text-left font-weight-bold'>Chceš svoje skóre ještě vylepšit? Beze všeho!</div></div>
                            <div className='col-5'><button className='btn btn-primary btn-block' onClick={this.newGame}>Hrát znovu</button></div>
                        </div>
                    </div>

                    <div className='window text-center'>
                        <div className='dash-header'>
                            <h3>Trofeje</h3>
                        </div>

                        <div id='trophies-grid' className='container'>
                            <div className='row'>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::KnihaPlnaSpomienok', "Kniha plná vzpomínek", "Rád pomáháš ostatním a víš, že se ti to někdy vrátí.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::ListokDoStrednejTriedy', "Lístek do střední třídy", "Rodinu jsi v klidu provedl rozbouřenými vodami finančních nástrah.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::NenechasSaNapalit', "Nenecháš se napálit", "Správně jsi zodpověděl všech 12 znalostních otázek. Tebe někdo jen tak neošálí.")}</div>
                            </div>
                            <div className='row'>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::PracaNaPrvomMieste', "Práce na prvém místě", "Práce je pro tebe důležitá a trávíš v ní dost času. Pamatuj ale na spokojenost rodiny a tvou energii.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::RodinaJeZaklad', "Rodina je základ", "Na rodině ti záleží a rád s ostatními trávíš čas a děláš jim radost. A oni na oplátku dělají radost tobě.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::Salmonela', "Salmonela", "Poslední levné nákupy se nepovedly. Nejen, že to jídlo už moc nechutnalo jako jídlo, ono bylo hlavně zkažené.")}</div>
                            </div>
                            <div className='row'>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::TichaDomacnost', "Tichá domácnost", "Dej si pozor na spokojenost. Poslední dobou se ti rodinné soužití nedaří.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::Vyhorenie', "Vyhoření", "Začínáš mít kruhy pod očima, podrážděne reaguješ a práce ti nejde od ruky. Pozor na vyhoření!")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::ZdraveTeloZdravyDuch', "Zdravé telo, zdravý duch", "Záleží ti na tom, co jíš. Víš, že zdravá strava je důležitá.")}</div>
                            </div>
                            <div className='row'>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::ZelenaPlaneta', "Zelená planeta", "Je vidět, že ti kromě peněz záleží i na životním prostředí. A to je dobře.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::ZenovyMnich', "Zenový mnich", "Víš, do čeho je potřeba vrazit energii, a kdy je dobré odpočívat. A to je dobře.")}</div>
                                <div className="col-md-4">{this.renderTrophy(events, 'Game::Events::Badges::ZivotNaHrane', "Život na hrane", "Fíha, ty umíš žít na hraně. Zbylo ti míň jak 100 Kč. Tak si dej pozor, ať přes hranu nepřepadneš.")}</div>
                            </div>
                        </div>

                        <div>

                        </div>

                        <div className='footer'>
                        </div>
                    </div>

                    <div className='window text-center'>
                        <div className='dash-header'>
                            <h3>Žebříček nejlepších hráčů</h3>
                        </div>
                        <div id='leaderboard'>
                            <table className='table'>
                                <tbody>
                                { this.props.leaderboard.list.map((entry, index) => {
                                    let className = entry.current ? 'current' : '';
                                    return (
                                    <tr key={index} className={className}><td>{index+1}.</td><td>{entry.current ? 'Ty' : 'Anonym'}</td><td>{entry.savings} Kč</td></tr>
                                )})}
                                </tbody>
                            </table>
                        </div>
                        <div className='footer'/>
                    </div>

                </div>
            </div>
        );
    }
}

Dashboard.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state,
        leaderboard: state.leaderboard,
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        loadLeaderboard: loadLeaderboard,
        createGame: createGame
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(Dashboard);
