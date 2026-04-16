import { useState } from "react"
import { z } from 'zod'
interface IDados {
    nome: string
    sobrenome: string
    cpf: string
    numero: number
}
const regras = z.object({
    nome: z.string().min(1),
    sobrenome: z.string().min(1),
    cpf: z.string().min(1).max(11),
    numero: z.number().min(1).max(11),
})
type Formulario = z.infer<typeof regras>

export default function Exercicio04() {
    const [dados, setDados] = useState<IDados[]>([])
    const [nome,setNome] = useState('')
    const [sobrenome,setSobrenome] = useState('')
    const [cpf,setCpf] = useState('')
    const [numero,setNumero] = useState('')
    //Formulários + Validação avançada
    //criar um usestate para armazenar os dados
    //fazer a inferencia das regras com zod
    function cadastroUsuario() {



    }
    return (
        <>
            <div className="w-full h-screen flex items-center justify-center flex-col gap-8">
                <h1>
                    cadastro de login
                </h1>
                <form onSubmit={cadastroUsuario} className="flex items-center justify-center flex-col gap-4">
                    <div>
                        <input type="text" placeholder="Digite seu e-mail" className="border-1 rounded-sm flex gap-4 pl-2" value={nome} onChange={e => setNome(e.target.value)}></input>
                    </div>
                    <div>
                        <input type="text" placeholder="Digite sua Senha" className="border-1 rounded-sm flex gap-4 pl-2" value={sobrenome} onChange={e => setSobrenome(e.target.value)}></input>
                    </div>
                    <div>
                        <input type="text" placeholder="Digite sua Senha" className="border-1 rounded-sm flex gap-4 pl-2" value={cpf} onChange={e => setCpf(e.target.value)}></input>
                    </div>
                    <div>
                        <input type="text" placeholder="Digite sua Senha" className="border-1 rounded-sm flex gap-4 pl-2" value={numero} onChange={e => setNumero(e.target.value)}></input>
                    </div>
                    <div>
                        <button type="submit" className="border-1 px-2 rounded-sm flex hover:bg-amber-50 hover:shadow-lg hover:text-black hover:shadow-gray-50" onSubmit={cadastroUsuario}>Enviar</button>
                    </div>
                </form>
                <div className="bg-white text-black flex">
                    {dados.map((item, index) => <p key={index}>{item.nome}</p>)}
                    {dados.map((item, index) => <p key={index}>{item.sobrenome}</p>)}
                </div>
                <div className="bg-white text-black flex">
                    {dados.map((item, index) => <p key={index}>aaa{item.cpf}</p>)}
                    {dados.map((item, index) => <p key={index}>bbb{item.numero}</p>)}
                </div>
            </div>
        </>
    )
}