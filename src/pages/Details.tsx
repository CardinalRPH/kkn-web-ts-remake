import { useEffect, useRef } from "react"
import BotComponent from "../components/details/BotComponent"
import { Navigate, useOutletContext, useParams } from "react-router-dom"
import type { OutletContextType } from "../types"
import detailEffect from "../utils/effects/detailEffect"
import Mid1Component from "../components/details/Mid1Component"
import Mid2Component from "../components/details/Mid2Component"
import TopComponent from "../components/details/TopComponent"

const Details = () => {
    const container1Ref = useRef(null)
    const botContainerRef = useRef<HTMLDivElement>(null)
    const { id } = useParams()
    const { data, storageImg }:OutletContextType = useOutletContext()
    const prokerData = data?.prokers.find(item => item.linkTo === id)

    const prokerImg = storageImg?.prokers.find(item => item.id === prokerData?.id)

    useEffect(() => {
        if (prokerData) {      
            // window.scrollTo(0, 0)
            detailEffect(container1Ref, botContainerRef)
            document.title = prokerData.title
            window.addEventListener("resize", () => {
                detailEffect(container1Ref, botContainerRef)
            })
        }
    }, [prokerData])

    useEffect(() => {
        detailEffect(container1Ref, botContainerRef)
    },[storageImg])

    return prokerData && prokerImg ? (
        <div className="">
            <div className=" py-44"></div>
            <TopComponent containerRef={container1Ref} imgData={prokerImg} dataProker={prokerData} />
            <Mid1Component dataMain={data.main} dataProker={prokerData} />
            <Mid2Component imgData={prokerImg}  dataProker={prokerData} />
            <BotComponent botContainerRef={botContainerRef} imgData={prokerImg} />
        </div>
    ) : (
        <Navigate to="/not-found" />
    )
}

export default Details