import OrdersList from "./components/OrdersList";

export default function Dashboard() {
    return (
        <>
            <div className="parent">
                <div className="column display-flex flex-direction-column">
                    <a className="btn btn-navigation" href="/admin/orders">
                        Pedidos
                    </a>
                    
                    <a className="btn btn-navigation" href="/admin/history">
                        Historico
                    </a>

                    <a className="btn btn-navigation" href="/admin/products">
                        Produtos
                    </a>
                </div>

                <div className="column">
                    <h1>Dashboard Admin</h1> {/* Titulo da Pagina*/}
                    <h2>Ultimos Pedidos</h2>
                    <OrdersList />
                </div>
            </div>
        </>
    );
}
