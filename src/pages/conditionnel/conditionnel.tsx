import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonButton, IonList, IonItem, IonInput } from "@ionic/react";
import { useState } from "react";


function ConditionnelPage() {
    const [visible, setVisible] = useState(true);
    const [itemInput, setItemInput] = useState('');
    const [data , setData] = useState<string[]>([]);

    const addItem = () => {
        if (itemInput.trim() !== '') {
            setData([...data, itemInput.trim()]);
            setItemInput('');
        }
        };


  return (
    <IonPage>
            <IonContent className="ion-padding">
              <div style={{ marginTop: '5cm' }}>
                <IonCard>
                    <IonCardHeader> 
                        {visible && <IonCardSubtitle>Le contenu est visible</IonCardSubtitle>}
                        <IonButton onClick={() => setVisible(!visible)}>Toggle Visibility</IonButton>
                        <IonCardTitle>Affichage conditionnel et gestion d'état</IonCardTitle>
                        <IonCardSubtitle>Exemples simples d'utilisation de useState</IonCardSubtitle>
                    </IonCardHeader>
                </IonCard>

                <IonList>
                    {data.map((item, index) => (
                        <><IonItem key={index}>{item}</IonItem><IonButton size="small" color="danger" onClick={() => {
                            setData(data.filter((_, i) => i !== index));
                        } }>Supprimer</IonButton></>
                    ))}

                    <IonInput value={itemInput} onIonChange={e => setItemInput(e.detail.value!)}></IonInput>
                    <IonItem>
                        <IonButton onClick={addItem}>Ajouter un item</IonButton>
                    </IonItem>
                </IonList>
              </div>
            </IonContent>
    </IonPage>
  );
}


export default ConditionnelPage;