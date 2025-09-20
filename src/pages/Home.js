import img1 from "../assets/1001.png";
import img2 from "../assets/1002.png";
import img3 from "../assets/1003.png";
import img4 from "../assets/1004.png";
import img5 from "../assets/1005.png";
import img6 from "../assets/1006.png";
import { useUpdateDocument } from "../hooks/useUpdateDocument";

export const Home = () => {
  useUpdateDocument("Home")
  const cartObjects = [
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
    {
      img: img3,
      name:"JBL Tune 760NC",
      price:"$179"
    },
    {
      img: img4,
      name:"Logitech H111 Wired",
      price:"$39"
    },
    {
      img: img5,
      name:"APPLE Airpods Max Bluetooth Headset",
      price:"$199"
    },
    {
      img: img6,
      name:"ZEBRONICS Zeb-Thunder Wired",
      price:"$29"
    }
  ]
  return (
    <main>
      <div className="home_page">
        {cartObjects.map((item,key)=>(
          <div className="card" key={key}>
            <div>
              <img src={item.img} alt="Img1" width="100%" height="250px"></img>
            </div>
            <div className="card_description">{item.name}</div>
            <div className="card_footer">
              <span className="card_price">{item.price}</span>
              <span>
                <button className="add_card">Add to cart</button>
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}