import "./global.css";

import { Button } from "./components/Button";

import styles from "./app.module.css";

export function App() {
  return (
    <div className={styles.container}>
      <Button name="Remover" />
      <span>0</span>
      <Button name="Adicionar" />
    </div>
  )
}