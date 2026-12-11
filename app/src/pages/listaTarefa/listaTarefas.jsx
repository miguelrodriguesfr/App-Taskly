import { IonContent, IonItem, IonList } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./listaTarefa.css";


export default function ListaTarefas({ tarefas, aoAlternar, aoAbrir }) {
  return (
    <>
      <Cabecalho nomePagina="Lista de Tarefas" />
      <IonContent>
        {tarefas.length === 0 && (
          <p className="listaVazia">Nenhuma aula cadastrada. Use a aba Adicionar.</p>
        )}

        <IonList>
          {tarefas.map((tarefa, indice) => (
            <IonItem key={indice}>
              <div className={tarefa.concluida ? "item itemConcluido" : "item"}>
                <div className="conteudoAula">
                  
                  
                  <h2>
                    <button type="button" className="abrirDetalhes"
                      onClick={() => aoAbrir(indice)}>
                      {tarefa.titulo}
                    </button>
                  </h2>
                  <p className="quandoAula">{tarefa.quando}</p>
                </div>
                
                
                <input
                  id={`conclusao-${indice}`}
                  className="checkConclusao"
                  type="checkbox"
                  aria-label={`Conclusão de ${tarefa.titulo}`}
                  checked={Boolean(tarefa.concluida)}
                  onChange={() => aoAlternar(indice)}
                />
              </div>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </>
  );
}
