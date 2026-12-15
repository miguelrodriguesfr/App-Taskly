
import { useState } from "react";
import {
  IonApp,
  IonTabs,
  IonTab,
  IonTabBar,
  IonTabButton,
  IonIcon
} from "@ionic/react";

import {
  addOutline,
  clipboardOutline,
  barChartOutline
} from "ionicons/icons";

import ListaTarefas from "./pages/listaTarefa/listaTarefas";
import CriarTarefa from "./pages/criarTarefa/criarTarefa";
import Resumo from "./pages/resumo/resumo";
import DetalhesTarefa from "./pages/detalhesTarefa/detalhesTarefa";
import "./App.css";

export default function App() {
  const [indiceSelecionado, setIndiceSelecionado] = useState(null);

  const [tarefas, setTarefas] = useState(() => {
    return JSON.parse(localStorage.getItem("Tarefas") || "[]");
  });

  function cadastrarTarefa(novaTarefa) {
    const tarefaComStatus = {
      ...novaTarefa,
      concluida: false
    };

    const listaAtualizada = [...tarefas, tarefaComStatus];

    localStorage.setItem("Tarefas", JSON.stringify(listaAtualizada));
    setTarefas(listaAtualizada);
  }

  function alternarConclusao(indiceSelecionado) {
    const listaAtualizada = tarefas.map((tarefa, indice) => {
      if (indice === indiceSelecionado) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida
        };
      }

      return tarefa;
    });

    localStorage.setItem("Tarefas", JSON.stringify(listaAtualizada));
    setTarefas(listaAtualizada);
  }

  function excluirTarefa(indiceExcluir) {
    const listaAtualizada = tarefas.filter(
      (tarefa, indice) => indice !== indiceExcluir
    );

    localStorage.setItem("Tarefas", JSON.stringify(listaAtualizada));
    setTarefas(listaAtualizada);

    setIndiceSelecionado(null);
  }

  const tarefaSelecionada = tarefas[indiceSelecionado];

  if (tarefaSelecionada) {
    return (
      <IonApp>
        <DetalhesTarefa
          tarefa={tarefaSelecionada}
          aoVoltar={() => setIndiceSelecionado(null)}
        />
      </IonApp>
    );
  }

  return (
    <IonApp>
      <IonTabs>
        <IonTab tab="home">
          <ListaTarefas
            tarefas={tarefas}
            aoAlternar={alternarConclusao}
            aoAbrir={setIndiceSelecionado}
            aoExcluir={excluirTarefa}
          />
        </IonTab>

        <IonTab tab="adicionarTarefa">
          <CriarTarefa aoCadastrar={cadastrarTarefa} />
        </IonTab>

        <IonTab tab="resumo">
          <Resumo tarefas={tarefas} />
        </IonTab>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home">
            <IonIcon icon={clipboardOutline} />
            Lista
          </IonTabButton>

          <IonTabButton tab="adicionarTarefa">
            <IonIcon icon={addOutline} />
            Adicionar
          </IonTabButton>

          <IonTabButton tab="resumo">
            <IonIcon icon={barChartOutline} />
            Resumo
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonApp>
  );
}
