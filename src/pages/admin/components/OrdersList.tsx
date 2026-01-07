import GenericModal from "../../../globals/GenericModal";

export default function OrdersList() {
    let orders = [
        {
            id: "1",
            customer: "Alice",
            pedidos: ["torta", "banofe"],
            total: 25.0,
        },
        { id: "2", customer: "Bob", pedidos: ["omelete", "suco"], total: 15.5 },
        {
            id: "3",
            customer: "Charlie",
            pedidos: ["torta", "refrigerante"],
            total: 20.0,
        },
    ];

    return (
        <div>
            {orders.map((order) => (
                <div key={order.id}>
                    <GenericModal
                        id={order.id}
                        title={`Dados do pedido de ${order.customer}`}
                        displayTitle={`${order.id} - Pedido de ${order.customer}`}
                        className="margin-bottom-1 width-80p padding-1 text-align-left"
                    >
                        <p>Itens:</p>
                        <strong>
                            <p>{order.pedidos.map(itens => {
                                return (<>
                                    <span>- {itens}</span><br />
                                </>
                                )
                            })}</p>
                        </strong>
                        <hr />
                        <p>Total: ${order.total.toFixed(2)}</p>
                    </GenericModal>
                </div>
            ))}
        </div>
    );
}
