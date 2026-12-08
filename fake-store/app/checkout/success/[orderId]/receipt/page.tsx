import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { apiUrl } from '@/lib/api'
import { routes } from '@/app/utils/routes'
import {Order, OrderItem, getOrder} from '@/services/orderService'
import styles from './receipt.module.css'
import PrintButton from './printButton'

async function ReceiptSheet({params} : {params: Promise<{
    orderId : string
}>}) {
    const {orderId} = await params;
    const fetchOrder = async (orderId : string) => {
        return await getOrder(orderId);
    }
    const order : Order | null = await fetchOrder(orderId);
    if (!order) notFound();

    return (
        <article className={styles.sheet}>
            <h1>Receipt</h1>
            <p>Order {order.id}</p>
            <p>{new Date(order.date).toLocaleDateString('en-US')}</p>
            <p>{order.customerFirstName} {order.customerLastName}, {order.customerEmail}</p>
            <p>{order.billingStreet}, {order.billingCity}, {order.billingState} {order.billingZip}</p>

            <table className={styles.items}>
                <thead>
                    <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>
                </thead>
                <tbody>
                    {order.items.map((item) => (
                        <tr key={item.id}>
                            <td>{item.title}</td>
                            <td>{item.quantity}</td>
                            <td>${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p>Subtotal: ${order.subtotal.toFixed(2)}</p>
            <p>{order.deliveryMethod}: ${order.deliveryCost.toFixed(2)}</p>
            <p><strong>Total: ${order.total.toFixed(2)}</strong></p>
            <p>Paid with {order.paymentBrand} ending in {order.paymentLast4}</p>

            <PrintButton/>
        </article>
    )
}

export default function Receipt({ params } : 
    PageProps<'/checkout/success/[orderId]/receipt'>
) {
    return (
        <Suspense fallback={<p>Loading receipt...</p>}>
            <ReceiptSheet params={params}/>
        </Suspense>
    )

}

