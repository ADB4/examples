import React, {useState, useEffect} from 'react';

export interface Item {
    id: string;
    name: string;
    price: number;
    category?: string;
}

interface CartItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
    category?: string;
}

interface CartProps {
    items: CartItem[];
    total: number;
}

const CartComponent: React.FC<{
    cart: CartProps;
    onEdit: (action: string, item: Item) => void;
}> = ({cart, onEdit}) => {
    return (
        <div className="cart">
            {cart.items.length === 0 && (
                <p>Your cart is empty.</p>
            )}
            {cart.items.length > 0 && (
                <>
                {cart.items.map((item) => (
                    <div className="item-card-compact">
                        <p>{item.name} - ${item.price} - #{item.quantity}</p>
                        <button onClick={() => onEdit("decrement", item)}>-</button>
                        <button onClick={() => onEdit("increment", item)}>+</button>
                        <button onClick={() => onEdit("remove", item)}>REMOVE</button>
                    </div>
                ))}
                <p>TOTAL: ${cart.total}</p>
                </>
            )}
        </div>
    )
}
const CatalogItem: React.FC<{
    item: Item;
    onAdd: (item: Item) => void;
}> = ({ item, onAdd }) => {
    return (
        <div className="item-card">
            <p>{item.name} - ${item.price}</p>
            <button type="button"
                    onClick={() => {onAdd(item)}}>ADD</button>
        </div>
    )
}
const StoreComponent: React.FC<{
    data: Item[];
}> = ({ data }) => {
    const [catalog, setCatalog] = useState<Item[]>(data);
    const [cart, setCart] = useState<CartProps>({
        items: [],
        total: 0.0
    });
 
    const handleAddToCart = (item: Item) => {
        const newItem: CartItem = {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        };
        if (cart.items.some(cartItem => cartItem.id === item.id)) {
            const newItems: CartItem[] = cart.items.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + 1} : cartItem)
            const newTotal: number = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            setCart(prev => ({...prev, items: newItems, total: newTotal}));
        } else {
            const newItems: CartItem[] = [...cart.items, newItem];
            const newTotal: number = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            setCart(prev => ({...prev, items: newItems, total: newTotal}));
        }
    }

    const handleEditCart = (action: string, item: Item) => {
        let newItems: CartItem[] = [];
        if (action === "increment") {
            newItems = cart.items.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + 1} : cartItem);
        } else if (action === "decrement") {
            if (cart.items.some(cartItem => cartItem.quantity === 1)) {
                newItems = cart.items.filter(cartItem => cartItem.id !== item.id);
            } else {
                newItems = cart.items.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity - 1} : cartItem);
            }
        } else if (action === "remove") {
            newItems = cart.items.filter(cartItem => cartItem.id !== item.id);
        }
        const newTotal: number = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        setCart(prev => ({...prev, items: newItems, total: newTotal}));
    }
    return (
        <div className="storefront">
            <CartComponent cart={cart} onEdit={handleEditCart} />
            <div className="catalog">
                {catalog.map((item) => (
                    <CatalogItem item={item} onAdd={handleAddToCart} />
                ))}
            </div>
        </div>
    )
}

export default StoreComponent;