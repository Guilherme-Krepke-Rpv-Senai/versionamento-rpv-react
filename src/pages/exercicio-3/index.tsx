import { useState } from "react"
import { z } from "zod"



interface IDados {
    email: string,
    senha: string
}
const regras = z.object({
    email: z.string().min(1),
    senha: z.string().min(6)
})

type Formulario = z.infer<typeof regras>

export default function Exercicio03() {
    //criar use state para armazenar os dados
    const [dados, setDados] = useState<IDados[]>([])
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    //estabelecer regras de validação usando o zod
    //criar um tipo
    //depois cria uma constante formulario que vai receber o zod resolver
    //funcao de sunbmitar
    //depois imprimir os dados
    function cadastrologin(e: React.FormEvent) {
        e.preventDefault()
        const novoUsuario = {email, senha};
        setDados(prev => [...prev,novoUsuario]);
        setEmail('');
        setSenha('');
    }

    return (
        <>
            <div className="w-full h-screen flex items-center justify-center flex-col gap-8">
                <h1>
                    cadastro de login
                </h1>
                <form onSubmit={cadastrologin} className="flex items-center justify-center flex-col gap-4">
                    <input type="text" placeholder="Digite seu e-mail" className="border-1 rounded-sm flex gap-4 pl-2" value={email} onChange={e => setEmail(e.target.value)}></input>
                    <input type="text" placeholder="Digite sua Senha" className="border-1 rounded-sm flex gap-4 pl-2" value={senha} onChange={e => setSenha(e.target.value)}></input>
                    <button type="submit" className="border-1 px-2 rounded-sm flex hover:bg-amber-50 hover:shadow-lg hover:text-black hover:shadow-gray-50" onSubmit={cadastrologin}>Enviar</button>
                </form>
                <div className="bg-white text-black">
                {dados.map((item, index) => <p key={index}>{item.email}</p>)}
                {dados.map((item, index) => <p key={index}>{item.senha}</p>)}
                </div>
            </div>
        </>
    )
}