import {Switch, Redirect, Route} from 'react-router-dom'

import LoginRoute from './components/LoginRoute'

import HomeRoute from './components/HomeRoute'

import NotFoundRoute from './components/NotFoundRoute'

import SafeGuardRoute from './components/SafeGuardRoute'

import './App.css'

// Replace your code here
const App = () => (
  <Switch>
    <Route exact path="/ebank/login" component={LoginRoute} />
    <SafeGuardRoute exact path="/" component={HomeRoute} />
    <Route exact path="/not-found" component={NotFoundRoute} />
    <Redirect to="not-found" />
  </Switch>
)

export default App
