
import { IonHeader, IonToolbar, IonTitle } from "@ionic/react";

export default function Cabecalho() {
  return (
    <IonHeader>
      <IonToolbar
        style={{
          "--background": "#09050F",
          "--border-color": "rgba(168, 85, 247, 0.25)",
          "--min-height": "68px"
        }}
      >
        <IonTitle className="logo-cabecalho">
          <img
            src="/logo-taskly.webp"
            alt="Taskly"
            style={{
              height: "48px",
              width: "auto",
              objectFit: "contain",
              display: "block"
            }}
          />
        </IonTitle>
      </IonToolbar>
    </IonHeader>
  );
}
