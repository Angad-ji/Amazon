export function formatCurrency(priceCents)
{
    return (priceCents/10).toFixed(2);
}

export default formatCurrency;