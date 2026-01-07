type OrderLinkProps = {
    value: string;
    text: string;
    className?: string;
};
export default function OrderLink({ value, text, className }: OrderLinkProps) {
    return (
        <a href={"admin/orders/" + value} className={className}>
            {text}
        </a>
    );
}
