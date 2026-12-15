
import { useState } from "react";
import { IonButton, IonContent } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./criarTarefa.css";

export default function CriarTarefa({ aoCadastrar }) {
  const [tarefa, setTarefa] = useState({
    titulo: "",
    quando: "",
    descricao: ""
  });

  function formatarData(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 8);

    if (numeros.length <= 2) {
      return numeros;
    }

    if (numeros.length <= 4) {
      return numeros.slice(0, 2) + "/" + numeros.slice(2);
    }

    return (
      numeros.slice(0, 2) +
      "/" +
      numeros.slice(2, 4) +
      "/" +
      numeros.slice(4)
    );
  }

  function SalvarTarefa() {
    if (!tarefa.titulo.trim()) {
      alert("Digite o nome da tarefa antes de salvar.");
      return;
    }

    aoCadastrar({
      ...tarefa,
      titulo: tarefa.titulo.trim()
    });

    alert("Tarefa salva: " + tarefa.titulo.trim());

    setTarefa({
      titulo: "",
      quando: "",
      descricao: ""
    });
  }

  return (
    <>
      <Cabecalho nomePagina="Criar Tarefa" />

      <IonContent>
        <div className="tarefas">
          <h1>Nova Tarefa</h1>

          <div className="inputsTarefa">
            <label htmlFor="titulo">Título:</label>
            <input
              id="titulo"
              type="text"
              placeholder="Ex.: Estudar programação"
              value={tarefa.titulo}
              onChange={e => setTarefa(anterior => ({
                ...anterior,
                titulo: e.target.value
              }))}
            />
          </div>

          <div className="inputsTarefa">
            <label htmlFor="quando">Quando:</label>
            <input
              id="quando"
              type="text"
              inputMode="numeric"
              maxLength={10}
              placeholder="DD/MM/AAAA"
              value={tarefa.quando}
              onChange={e => setTarefa(anterior => ({
                ...anterior,
                quando: formatarData(e.target.value)
              }))}
            />
          </div>

          <div className="inputsTarefa">
            <label htmlFor="descricao">Descrição:</label>
            <textarea
              id="descricao"
              placeholder="Detalhes da tarefa"
              value={tarefa.descricao}
              onChange={e => setTarefa(anterior => ({
                ...anterior,
                descricao: e.target.value
              }))}
            />
          </div>

          <IonButton onClick={SalvarTarefa}>
            Salvar Tarefa
          </IonButton>
        </div>
      </IonContent>
    </>
  );
}
