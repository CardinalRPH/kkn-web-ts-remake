import { useEffect, useRef } from "react"
import { useLocation, useNavigate, useOutletContext } from "react-router-dom"
import type { OutletContextType } from "../types"
import HeroMain from "../components/HeroMain"
import HomeMainText from "../components/HomeMainText"
import ContainerTris from "../components/ContainerTris"
import homeEffect from "../utils/effects/homeEffect"
import heroImg from "../assets/images/hero/hero.jpg"

const Home = () => {
    const textMain = useRef(null)
    const textSecond = useRef(null)
    const heroContainer = useRef<HTMLDivElement>(null)
    const prokerRef = useRef<HTMLDivElement>(null)
    const { state } = useLocation();
    const { targetId } = state || {}
    const { data, storageImg }: OutletContextType = useOutletContext()
    const navigate = useNavigate()


    useEffect(() => {
        const containerTrisRef = document.querySelectorAll(`.container-tris`)
        if (heroContainer.current) {
            heroContainer.current.style.backgroundImage = `url(${heroImg})`
        }
        homeEffect(textMain, textSecond, containerTrisRef, data.prokers, data.main.group, navigate)
    }, [data.main.group, data.prokers, navigate, storageImg])



    useEffect(() => {
        const p = prokerRef.current;
        if (!p) return;

        if (targetId === "proker") {
            p.scrollIntoView();
        } else {
            window.scrollTo(0, 0);
        }
    }, [targetId]);

    useEffect(() => {
        document.title = "KKN17 Langensari 2024"
    }, [])

    return (
        <div className=" bg-softCream">
            <HeroMain heroContainerRef={heroContainer} />
            <HomeMainText mainTextRef={textMain} secondTextRef={textSecond} />
            <div ref={prokerRef}>
                {data.prokers.map((item, index) => {
                    const imgItem = storageImg?.prokers.find(storeImg => storeImg.id === item.id)
                    if (imgItem) {
                        return (
                            <ContainerTris link={item.linkTo} img={imgItem} navigate={navigate} key={index} />
                        )
                    } else {
                        return (<h1>No File</h1>)
                    }
                })}
            </div>
        </div>

    )
}

export default Home