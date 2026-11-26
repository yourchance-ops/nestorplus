import React from "react"
import PropTypes from "prop-types"
import { Router, BrowserRouter, IndexRoute, MemoryRouter } from "react-router-dom";
import App from "./app";
import { createStore, applyMiddleware } from "redux";
import { createLogger } from 'redux-logger';
import thunk from 'redux-thunk';
import promise from 'redux-promise';
import { Provider } from 'react-redux';
import allReducers from './reducers';
import createHistory from 'history/createMemoryHistory';
import { apiMiddleware } from 'redux-api-middleware';
import { ConnectedRouter, routerReducer, routerMiddleware, push } from 'react-router-redux'
import { loadGameState } from './actions'
import gameListener from './game-listener'
import ReactGA from 'react-ga';

const history = createHistory({ basename: '/' });
const historyMiddleware = routerMiddleware(history);

const store = createStore(
    allReducers,
    applyMiddleware(apiMiddleware,thunk,promise,historyMiddleware)
);


gameListener(store);
loadGameState();

// history.listen((location, action) => {
//     console.log(`location change ${JSON.stringify(location)}`);
// });

class Main extends React.Component {
  render () {
    return (
      <Provider store={store}>
        <Router history={history}>
          <App location={this.props.location}/>
        </Router>
      </Provider>
    );
  }
}

Main.propTypes = {};

export default Main;
