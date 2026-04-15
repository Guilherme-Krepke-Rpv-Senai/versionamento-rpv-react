


export default function Exercicio01() {
    //criar use state para armazenar os dados
    //estabelecer regras
    //criar um tipo
    //depois cria uma constante formulario que vai receber o zod resolver
    //funcao de sunbmitar
    //depois imprimir os dados

    return (
        <>
        <div className="w-full h-screen flex items-center justify-center flex-col gap-2">
            <h1>
                cadastro de login
            </h1>
            <input type="text" placeholder="Digite seu e-mail" className="border-1 rounded-sm flex gap-4"></input>
            <input type="text" placeholder="Digite sua Senha" className="border-1 rounded-sm flex gap-4"></input>
            <button className=" border-1 px-2 rounded-sm">Enviar</button>
        </div>
        </>
    )
}