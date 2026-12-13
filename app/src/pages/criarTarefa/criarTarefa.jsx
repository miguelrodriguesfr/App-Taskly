import { useState } from "react";
import { IonButton, IonContent } from "@ionic/react";
import Cabecalho from "../../components/cabecalho";
import "./criarTarefa.css";
export default function CriarTarefa({ aoCadastrar }) {
  const [tarefa, setTarefa] = useState({
    titulo: "",
    quando: "",
    descricao: "",
    imagem: ""
  });
  function handleImage(event) {
    const arquivo = event.target.files[0];
    if (!arquivo) return;

    const reader = new FileReader();
    reader.onload = () => {
      setTarefa(anterior => ({
        ...anterior,
        imagem: reader.result
      }));
    };
    reader.readAsDataURL(arquivo);
  }
  function SalvarTarefa() {
    aoCadastrar(tarefa);
    alert("Tarefa salva: " + tarefa.titulo);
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
              placeholder="Ex.: Aula de programação"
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
              placeholder="Ex.: 01/12/2026"
              value={tarefa.quando}
              onChange={e => setTarefa(anterior => ({
                ...anterior,
                quando: e.target.value
              }))}
            />
          </div>
          <div className="inputsTarefa">
            <label htmlFor="descricao">Descrição:</label>
            <textarea
              id="descricao"
              placeholder="Detalhes da Tarefa"
              value={tarefa.descricao}
              onChange={e => setTarefa(anterior => ({
                ...anterior,
                descricao: e.target.value
              }))}
            />
          </div>
          
          <div className="inputsTarefa">
            <label htmlFor="imagem">Imagem da tarefa (opcional):</label>
            <input id="imagem" type="file" accept="image/*"
              onChange={handleImage} />
            <small>Escolha uma imagem pequena para salvar neste navegador.</small>
          </div>
          
          {tarefa.imagem && (
            <img className="previaImagem" src={tarefa.imagem}
              alt="Prévia da imagem selecionada" />
          )}
          <IonButton color="dark" onClick={SalvarTarefa}>
            Salvar Tarefa
          </IonButton>
        </div>
      </IonContent>
    </>
  );
}
