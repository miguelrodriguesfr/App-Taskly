

import { IonContent, IonButton } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./detalhesTarefa.css";


export default function DetalhesTarefa({ tarefa, aoVoltar }) {
  return (
    <>
      <Cabecalho nomePagina="Detalhes da Tarefa" />
      <IonContent>
        <section className="detalhesAula">
          
          
          {tarefa.imagem && (
            <img className="imagemDetalhe" src={tarefa.imagem}
              alt={`Imagem de ${tarefa.titulo}`} />
          )}
          <h1>{tarefa.titulo}</h1>
          <p><strong>Quando:</strong> {tarefa.quando}</p>
          <p>{tarefa.concluida ? "Tarefa concluída" : "Tarefa pendente"}</p>
          
          <h2>Descrição</h2>
          <p className="descricaoCompleta">{tarefa.descricao}</p>
          
          <IonButton onClick={aoVoltar}>Voltar à lista</IonButton>
        </section>
      </IonContent>
    </>
  );
}
