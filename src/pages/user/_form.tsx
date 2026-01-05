import api from "../../globals/api";

export default function Form() {
    return (
        <>
            <h1>Formulario do pedido</h1>
            <div>
                <form>
                    <input type="text" name="name" placeholder="Nome" />
                    <input type="text" name="address" placeholder="Endereço" />
                    <button type="submit">Enviar</button>
                </form>
            </div>
        </>
    );
}
