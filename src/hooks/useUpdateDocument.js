import { useEffect } from "react"

export const useUpdateDocument = (name) => {
    useEffect(()=>{
        document.title = "Shopping Cart / " + name
    },[name])
  return null
}