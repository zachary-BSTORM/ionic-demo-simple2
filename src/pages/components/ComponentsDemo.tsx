import React from 'react';
import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonButton, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonIcon, IonBadge, IonList, IonTabBar, IonTabButton, IonBreadcrumbs, IonBreadcrumb, IonInput, IonCardContent } from '@ionic/react';
import { heart, musicalNote, calendar } from 'ionicons/icons';

const ComponentsDemo: React.FC = () => {
  return (
    <IonPage>
            <IonContent className="ion-padding">
              <div style={{ marginTop: '5cm' }}>
                <IonCard>
                  <IonCardHeader>
                    <IonCardTitle>Composants Ionic</IonCardTitle>
                    <IonCardSubtitle>Exemples de tous les composants utilisés</IonCardSubtitle>
                  </IonCardHeader>
                  <IonCardContent>
                    <IonButton expand="block" color="primary">Bouton principal</IonButton>
                    <IonButton expand="block" color="secondary">Bouton secondaire</IonButton>
                    <IonButton shape="round"><IonIcon slot="icon-only" icon={heart} /></IonButton>
                    <IonInput label="Email" type="email" placeholder="Votre email" />
                    <IonBadge color="success">Badge</IonBadge>
                    <IonList>
                      <IonItem><IonLabel>Item 1</IonLabel></IonItem>
                      <IonItem><IonLabel>Item 2</IonLabel></IonItem>
                    </IonList>
                    <IonAccordionGroup>
                      <IonAccordion value="first">
                        <IonItem slot="header" color="light">
                          <IonLabel>Accordion</IonLabel>
                        </IonItem>
                        <div className="ion-padding" slot="content">
                          <IonItem color="light"><IonLabel>Contenu de l'accordéon</IonLabel></IonItem>
                        </div>
                      </IonAccordion>
                    </IonAccordionGroup>
                    <IonBreadcrumbs>
                      <IonBreadcrumb href="/home">Home</IonBreadcrumb>
                      <IonBreadcrumb href="/components">Composants</IonBreadcrumb>
                    </IonBreadcrumbs>
                    <IonTabBar slot="bottom">
                      <IonTabButton tab="home" href="/home">
                        <IonIcon icon={calendar} />
                        <IonLabel>Accueil</IonLabel>
                      </IonTabButton>
                      <IonTabButton tab="components" href="/components">
                        <IonIcon icon={musicalNote} />
                        <IonLabel>Composants</IonLabel>
                      </IonTabButton>
                    </IonTabBar>
                  </IonCardContent>
                </IonCard>
              </div>
            </IonContent>
    </IonPage>
  );
};

export default ComponentsDemo;
