import { useState } from "react"


//criar um counter com historico
export default function Exercicio01() {
    const [count, setCount] = useState(0);
    const [historico, setHistorico] = useState<number[]>([]);

    const salvarhistorico = () => {
        setHistorico([...historico, count]);
    };
    
    return (
        <>
            <div className="w-full h-screen flex flex-col items-center justify-center">
                <h1 className="mb-8">Salvo: {historico.length > 0 ? historico[historico.length - 1]: ' O historico está vazio'}</h1>
                <h1 className="mb-8">Atualizado: {`${count}`}</h1>
                <button className="" onClick={() => setCount(count + 1)}>+1</button>
                <button className="" onClick={() => setCount(count - 1)}>-1</button>
                <button className="" onClick={salvarhistorico}>salvar</button>
            </div>
        </>
    )
}