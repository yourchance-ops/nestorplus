import React from 'react'
import ReactDOM from 'react-dom'
import Main from './app/main'
import './styles/index.sass'

// Standalone entry — replaces react_on_rails registration from Rails packs/app.js
ReactDOM.render(<Main />, document.getElementById('root'))
