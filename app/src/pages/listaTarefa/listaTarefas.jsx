
import { IonContent, IonList } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./listaTarefa.css";

export default function ListaTarefas({
  tarefas,
  aoAlternar,
  aoAbrir
}) {
  const tarefasPendentes = tarefas
    .map((tarefa, indice) => ({ tarefa, indice }))
    .filter((item) => !item.tarefa.concluida);

  const tarefasConcluidas = tarefas
    .map((tarefa, indice) => ({ tarefa, indice }))
    .filter((item) => item.tarefa.concluida);

  function renderizarTarefas(lista) {
    return lista.map(({ tarefa, indice }) => (
      <div
        key={indice}
        className={tarefa.concluida ? "item itemConcluido" : "item"}
      >
        <div className="conteudoAula">
          <h2>
            <button
              type="button"
              className="abrirDetalhes"
              onClick={() => aoAbrir(indice)}
            >
              {tarefa.titulo || "Tarefa sem nome"}
            </button>
          </h2>

          <p className="quandoAula">{tarefa.quando}</p>
        </div>

        <input
          id={`conclusao-${indice}`}
          className="checkConclusao"
          type="checkbox"
          aria-label={`Conclusão de ${tarefa.titulo || "tarefa sem nome"}`}
          checked={Boolean(tarefa.concluida)}
          onChange={() => aoAlternar(indice)}
        />
      </div>
    ));
  }

  return (
    <>
      <Cabecalho nomePagina="Lista de Tarefas" />

      <IonContent>
        {tarefas.length === 0 ? (
          <p className="listaVazia">
            Nenhuma tarefa cadastrada. Use a aba Adicionar.
          </p>
        ) : (
          <>
            <section className="secaoTarefas">
              <div className="tituloSecao">
                <h2>Tarefas Pendentes</h2>
                <span>{tarefasPendentes.length}</span>
              </div>

              <IonList>
                {tarefasPendentes.length > 0 ? (
                  renderizarTarefas(tarefasPendentes)
                ) : (
                  <p className="mensagemSecao">
                    Nenhuma tarefa pendente.
                  </p>
                )}
              </IonList>
            </section>

            <section className="secaoTarefas secaoConcluidas">
              <div className="tituloSecao">
                <h2>Tarefas Concluídas</h2>
                <span>{tarefasConcluidas.length}</span>
              </div>

              <IonList>
                {tarefasConcluidas.length > 0 ? (
                  renderizarTarefas(tarefasConcluidas)
                ) : (
                  <p className="mensagemSecao">
                    Nenhuma tarefa concluída ainda.
                  </p>
                )}
              </IonList>
            </section>
          </>
        )}
      </IonContent>
    </>
  );
}
