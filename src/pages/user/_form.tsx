import { Link } from "react-router-dom";
import api from "../../globals/api";

export default function Form() {
    let comidas = [
        { nome: "torta", preco: 5.0 },
        { nome: "omelete", preco: 10.0 },
        { nome: "banofe", preco: 15.0 },
    ];
    let bebidas = [
        { nome: "refrigerante", preco: 5.0 },
        { nome: "suco", preco: 8.0 },
        { nome: "agua", preco: 3.0 },
    ];
    let acompanhamentos = [
        { nome: "batata-frita P", preco: 5.0 },
        { nome: "batata-frita M", preco: 10.0 },
        { nome: "batata-frita G", preco: 15.0 },
        ,
    ];
    return (
        <>
            <div className="parent">
                <div className="display-flex flex-direction-column">
                    <a className="btn btn-navigation" href="#comida">
                        Comida
                    </a>
                    <a className="btn btn-navigation" href="#bebida">
                        Bebida
                    </a>
                    <a className="btn btn-navigation" href="#acompanhamento">
                        Acompanhamento
                    </a>
                    <a className="btn btn-navigation" href="#endereco">
                        Endereço
                    </a>
                </div>

                <div className="section-2">
                    <form className="display-flex flex-direction-column width-80p margin-auto">
                        <h2>Formulario do pedido</h2>

                        <h2 id="comida">Comida</h2>

                        {comidas.map((comida) => (
                            <div className="display-flex flex-justify-between">
                                {comida.nome}
                                <input
                                    type="checkbox"
                                    value={comida.nome}
                                    name="comida"
                                    id=""
                                />
                            </div>
                        ))}

                        {/* <select name="comida[]" id="" multiple>
                            <option value="">torta</option>
                            <option value="">omelete</option>
                            <option value="">banofe</option>
                        </select> */}

                        <h2 id="bebida">Bebida</h2>

                        {bebidas.map((bebida) => (
                            <div className="display-flex flex-justify-between">
                                {bebida.nome}
                                <input
                                    type="checkbox"
                                    value={bebida.nome}
                                    name="bebida"
                                    id=""
                                />
                            </div>
                        ))}

                        {/* <select name="bebida[]" id="" multiple>
                            <option value="">refrigerante</option>
                            <option value="">suco</option>
                            <option value="">água</option>
                        </select> */}

                        <h2 id="acompanhamento">Acompanhamento</h2>

                        {acompanhamentos.map((acompanhamento) => (
                            <div className="display-flex flex-justify-between">
                                {acompanhamento?.nome}
                                <input
                                    type="checkbox"
                                    value={acompanhamento?.nome}
                                    name="acompanhamento"
                                    id=""
                                />
                            </div>
                        ))}

                        {/* <select name="bebida[]" id="" multiple>
                            <option value="">batata frita P</option>
                            <option value="">batata frita M</option>
                            <option value="">batata frita G</option>
                        </select> */}

                        <h2 id="endereco">Endereço</h2>

                        <input type="text" name="name" placeholder="Nome" />
                        <input
                            type="text"
                            name="address"
                            placeholder="Endereço"
                        />
                        <br />
                        <button type="submit">Enviar</button>
                    </form>
                </div>
            </div>
        </>
    );
}
