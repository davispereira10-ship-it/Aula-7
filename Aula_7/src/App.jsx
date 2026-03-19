import CardFuncionario from "./components/CardFuncionario";
import dadosFuncionarios from "./App.module.css";

function App() {
  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Nossa Equipe</h1>

      <div className={styles.gridCards}>
        {/* Aqui iremos realizar o .map() para mostrar a lista */}
      </div>
    </div>
  );
}t