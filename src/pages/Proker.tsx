import { useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import type { OutletContextType } from "../types"
import Slider from "../components/Slider"
import prokerEffect from "../utils/effects/prokerEffect"
const Proker = () => {
    const { data, storageImg }:OutletContextType = useOutletContext()
    useEffect(() => {
        const slide = document.querySelectorAll(".slide")
        prokerEffect(slide)
        document.title = "Proker"
    },[])
    return (
        <div className=" min-h-screen py-16">
            <Slider prokerData={data.prokers} prokerImg={storageImg.prokers} />
        </div>
    )

}

export default Proker