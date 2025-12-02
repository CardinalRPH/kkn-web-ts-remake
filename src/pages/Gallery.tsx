import { useEffect, useState } from "react"
import { useOutletContext } from "react-router-dom"
import type { OutletContextType } from "../types"
import GModal from "../components/GModal"
import GridderComponent from "../components/GridderComponent"
import galleryEffect from "../utils/effects/galleryEffect"

const Gallery = () => {
    const [modalState, setModalState] = useState(false)
    const [currentImage, setCurrentImage] = useState<string | null>(null)
    const { storageImg }: OutletContextType = useOutletContext()
    const photoClicked = (imgUri: string) => {
        setModalState(true)
        setCurrentImage(imgUri)
    }

    useEffect(() => {
        galleryEffect()
        document.title = "Gallery"
    }, [])
    
    return (
        <>
            <div className="pt-24 flex flex-col items-center  bg-gray-50">
                <h1 className=" text-6xl font-roboto font-semibold text-softBlack2">GALLERY</h1>
                <GridderComponent imgOnclick={photoClicked} imgAll={storageImg.allImgs} />
            </div>
            <GModal open={modalState} onClose={() => { setModalState(false) }} >
                <img className="object-cover h-90vh" src={currentImage? currentImage :""} />
            </GModal>
        </>
    )
}

export default Gallery