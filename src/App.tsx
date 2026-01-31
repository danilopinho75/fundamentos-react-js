import "./global.css";

import { useState } from "react";

import { Button } from "./components/Button";

import styles from "./app.module.css";

export function App() {
  const [count, setCount] = useState(0);

  function handleAdd() {
    setCount(count + 1);
  }

  function handleRemove() {
    setCount(count - 1);
  }


  return (
    <div className={styles.container}>
      <Button name="Remover" onClick={handleRemove} />
      <span>{count}</span>
      <Button name="Adicionar" onClick={handleAdd} />
    </div>
  )
}