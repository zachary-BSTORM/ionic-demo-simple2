
import React, { useState } from 'react';
import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonButton, IonInput, IonAlert } from '@ionic/react';


const Home: React.FC = () => {
  const [value, setValue] = useState(false);
  const [list, setList] = useState<string[]>(['Item 1', 'Item 2', 'Item 3']);
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [showAlert, setShowAlert] = useState(false);

  return (
    <IonPage>
            <IonContent className="ion-padding">
              <div style={{ marginTop: '5cm' }}>
                <IonCard>
                  <IonCardHeader>
                    <IonCardTitle>Bienvenue sur la démo Ionic React</IonCardTitle>
                    <IonCardSubtitle>Navigation simple et composants</IonCardSubtitle>
                  </IonCardHeader>
                  <IonButton expand="block" routerLink="/components">Voir les composants Ionic</IonButton>
                </IonCard>
              </div>


              {/* Affichage conditionnel simple */}
              <IonButton onClick={() => setValue(!value)}>Toggle Value</IonButton>
              {value && <p>Valeur est true</p>}

              {/* Compteur */}
              <IonButton onClick={() => setCount(count + 1)}>Incrémenter</IonButton>
              <p>Compteur : {count}</p>

              {/* Input contrôlé */}
              <IonInput
                placeholder="Tapez ici"
                value={input}
                onIonChange={e => setInput(e.detail.value!)}
                style={{ marginBottom: 8 }}
              />
              <p>Vous avez tapé : {input}</p>

              {/* Affichage liste + suppression d'item */}
              <IonButton onClick={() => setList([...list, `Item ${list.length + 1}`])}>Ajouter un item</IonButton>
              <ul>
                {list.map((item, index) => (
                  <li key={index} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {item}
                    <IonButton size="small" color="danger" onClick={() => setList(list.filter((_, i) => i !== index))}>Supprimer</IonButton>
                  </li>
                ))}
              </ul>

              {/* IonAlert démo */}
              <IonButton onClick={() => setShowAlert(true)}>Afficher une alerte</IonButton>
              <IonAlert
                isOpen={showAlert}
                onDidDismiss={() => setShowAlert(false)}
                header="Alerte"
                message="Ceci est une alerte Ionic !"
                buttons={['OK']}
                
              />

              {/* Affichage conditionnel avancé */}
              <IonButton onClick={() => setValue(v => !v)}>Afficher/masquer un bloc</IonButton>
              {value ? <IonCard>Bloc affiché quand value est true</IonCard> : <p>Bloc caché</p>}

              
            </IonContent>
    </IonPage>
  );
};

export default Home;
