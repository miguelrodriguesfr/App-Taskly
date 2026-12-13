
import { IonContent } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./resumo.css";



export default function Resumo({ tarefas }) {
  const total = tarefas.length;
  const concluidas = tarefas.filter(tarefa => tarefa.concluida).length;
  const pendentes = total - concluidas;
  return (
    <>
      <Cabecalho nomePagina="Resumo" />
      <IonContent>
        
        <div className="resumoAulas">
          <h1>Suas Tarefas</h1>
          <p>Os números acompanham os registros da lista.</p>
          <dl>
            <div><dt>Total de Tarefas</dt><dd>{total}</dd></div>
            <div><dt>Concluídas</dt><dd>{concluidas}</dd></div>
            <div><dt>Pendentes</dt><dd>{pendentes}</dd></div>
          </dl>
        </div>
      </IonContent>
    </>
  );
}
