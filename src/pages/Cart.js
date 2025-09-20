import img1 from "../assets/1001.png";
import img2 from "../assets/1002.png";
import { useUpdateDocument } from "../hooks/useUpdateDocument";
export const Cart = () => {
  useUpdateDocument("Cart")
  const Cart = [
    {
      img: img1,
      name:"Sony Wh-Ch510 Bluetooth Wireless",
      price:"$149"
    },
    {
      img: img2,
      name:"boAt Rockerz 450",
      price:"$49"
    },
  ]
  return (
    <main>
      <h2 style={{textAlign:"center",marginTop: 0}}>Cart Items : {Cart?.length}</h2>
      {Cart.map((item, key)=>(
      <div className="card_list" key={key}>
        <img src={item.img} width="150px" alt={item.name}></img>
        <p className="card_description">{item.name}</p>
        <p className="card_price">{item.price}</p>
        <button className="remove_btn">Remove</button>
      </div>
      ))}
    </main>
  )
}