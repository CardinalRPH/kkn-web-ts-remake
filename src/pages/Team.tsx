import { useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import type { OutletContextType } from "../types"
import GridTeamComponent from "../components/GridTeamComponent"

const Team = () => {
    const { data, storageImg }:OutletContextType = useOutletContext()
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    return (
        <div className="pt-24 flex flex-col items-center bg-softBlue">
            <h1 className=" text-6xl font-roboto font-semibold">TEAM</h1>
            <GridTeamComponent teamData={data.teams} teamImg={storageImg?.teams} />
        </div>
    )
}

export default Team