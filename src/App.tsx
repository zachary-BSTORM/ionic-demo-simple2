import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';


import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';
import ComponentsDemo from './pages/components/ComponentsDemo';
import ComponentIonic from './pages/ComponentIonic/ComponentIonic';
import ConditionnelPage from './pages/conditionnel/conditionnel';

setupIonicReact();


const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <Navbar />
      <IonRouterOutlet id="main-content">
        <Route exact path="/home" component={Home} />
        <Route exact path="/components" component={ComponentsDemo} />
        <Route exact path="/components2" component={ComponentIonic} />
        <Route exact path="/conditionnel" component={ConditionnelPage} />
        <Route exact path="/" render={() => <Redirect to="/home" />} />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
