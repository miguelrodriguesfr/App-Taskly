import { IonHeader, IonToolbar, IonTitle } from "@ionic/react";
export default function Cabecalho({}) {
  return (
    <IonHeader>
      <IonToolbar color="dark">
        <IonTitle className="logo-cabecalho">
          <img
            src="/logo-taskly.webp"
            alt="Taskly"
            style={{
              height: "40px",
              width: "auto",
              objectFit: "contain"
            }}
          />
        </IonTitle>
      </IonToolbar>
    </IonHeader>
  );
}
