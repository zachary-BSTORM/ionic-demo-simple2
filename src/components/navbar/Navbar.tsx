
import React from 'react';
import { IonButton, IonButtons, IonHeader, IonMenu, IonMenuButton, IonTitle, IonToolbar, IonList, IonItem, IonContent } from '@ionic/react';
import { menuController } from '@ionic/core';
import { useIonRouter } from '@ionic/react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const router = useIonRouter();

  const goTo = async (path: string) => {
    router.push(path, 'forward', 'replace');
    await menuController.close();
  };

  return (
    <>
      {/* Menu latéral */}
      <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>

          <IonList >
            <IonItem><Link to="/home">Accueil</Link></IonItem>
            <IonItem><Link to="/components">Composants</Link></IonItem>
            <IonItem><Link to="/components2">Composants 2</Link></IonItem>
            <IonItem><Link to="/conditionnel">Conditionnel</Link></IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      {/* Header global (hors IonPage) */}
      <IonHeader slot="fixed">
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={() => goTo('/home')}>Accueil</IonButton>
          </IonButtons>
          <IonTitle>Démo Ionic</IonTitle>
          <IonButtons slot="end">
            <IonMenuButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
    </>
  );
};

export default Navbar"