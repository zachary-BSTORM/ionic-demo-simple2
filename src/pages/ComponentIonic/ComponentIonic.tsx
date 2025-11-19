import React from 'react';
import { IonPage, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonButton, IonIcon, IonActionSheet, IonAlert, IonBadge, IonList, IonTabBar, IonTabButton, IonBreadcrumbs, IonBreadcrumb } from '@ionic/react';
import { heart, musicalNote, calendar } from 'ionicons/icons';
import './ComponentIonic.css';

const ComponentIonic: React.FC = () => {
  return (
    <IonPage id="main-content">
            <IonContent className="ion-padding">
              <div style={{ marginTop: '5cm' }}>
                <div className="header-container ion-padding">
                  <h3>Composants</h3>
                  <IonBreadcrumbs>
                    <IonBreadcrumb href="/home">Home</IonBreadcrumb>
                    <IonBreadcrumb href="/component">Composants</IonBreadcrumb>
                  </IonBreadcrumbs>
                </div>

                <IonAccordionGroup>
                  <IonAccordion value="first">
                    <IonItem slot="header" color="dark">
                      <IonLabel>Menu</IonLabel>
                    </IonItem>
                    <div className="ion-padding" slot="content">
                      <IonItem color="light"><IonLabel>First Accordion</IonLabel></IonItem>
                      <IonItem color="light"><IonLabel>Second Accordion</IonLabel></IonItem>
                    </div>
                  </IonAccordion>
                </IonAccordionGroup>

                <IonButton shape="round" onClick={() => alert('click')}>Composants</IonButton>
                <IonButton shape="round">Test</IonButton>
                <IonButton shape="round"><IonIcon slot="icon-only" icon={heart} /></IonButton>

                <IonButton id="open-action-sheet">Open</IonButton>
                <IonActionSheet
                  trigger="open-action-sheet"
                  header="Actions"
                  buttons={[
                    { text: 'Delete', role: 'destructive', data: { action: 'delete' } },
                    { text: 'Share', data: { action: 'share' } },
                    { text: 'Cancel', role: 'cancel', data: { action: 'cancel' } }
                  ]}
                />

                <IonButton id="present-alert">Click Me</IonButton>
                <IonAlert
                  trigger="present-alert"
                  header="A Short Title Is Best"
                  message="A message should be a short, complete sentence."
                  buttons={['Action']}
                />

                <IonList>
                  <IonItem><IonLabel>Followers</IonLabel><IonBadge color="primary">22k</IonBadge></IonItem>
                  <IonItem><IonLabel>Likes</IonLabel><IonBadge color="secondary">118k</IonBadge></IonItem>
                  <IonItem><IonLabel>Stars</IonLabel><IonBadge color="tertiary">34k</IonBadge></IonItem>
                </IonList>

                <IonTabBar color="light">
                  <IonTabButton tab="tab1"><IonIcon icon={heart} /><IonLabel>Favorites</IonLabel></IonTabButton>
                  <IonTabButton tab="tab2"><IonIcon icon={musicalNote} /><IonLabel>Music</IonLabel></IonTabButton>
                  <IonTabButton tab="tab3"><IonIcon icon={calendar} /><IonLabel>Calendar</IonLabel></IonTabButton>
                </IonTabBar>
              </div>
            </IonContent>
    </IonPage>
  );
};

export default ComponentIonic;
