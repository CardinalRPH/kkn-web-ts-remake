import { useEffect, useRef, useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import type { LoadDataImgType, OutletContextType } from "../types"
import Navbar from "../components/Navbar"
import Header from "../components/Header"
import Footer from "../components/Footer"
import data from "../data/mainData.json"
import loadDataImage from "../data/imagesData"

const RootLayout = () => {
    const socialIcoRef = useRef<HTMLDivElement>(null)
    const logoRef = useRef<HTMLDivElement>(null)
    const footerRef = useRef(null)
    const [navState, setNavState] = useState<boolean>(false)
    const location = useLocation()

    //storage
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [storageImg, _setStorageImg] = useState<LoadDataImgType>(loadDataImage)

    useEffect(() => {
        ScrollTrigger.refresh()
    }, [location.pathname])

    return (
        <div className=" bg-gray-50">
            <Navbar navState={navState} setNavState={setNavState} />
            <Header socialIcoRef={socialIcoRef} logoRef={logoRef} navState={navState} setNavState={setNavState} />
            <Outlet context={{ navState, setNavState, storageImg, data } as OutletContextType} />
            <Footer footerRef={footerRef} />
        </div>
    )
}

export default RootLayout