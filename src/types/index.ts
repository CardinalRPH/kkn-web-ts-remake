import type { Dispatch, SetStateAction } from "react"

export type ProkerFileDataType = {
    id: number,
    file: UriStorageCBType[]
}

export type LoadDataImgType = {
    prokers: ProkerFileDataType[]
    teams: UriStorageCBType[]
    allImgs: UriStorageCBType[]
}

export type UriStorageCBType = {
    fileName: string
    uri: string
    ext: string
}

export type NavbarType = {
    navState: boolean
    setNavState: Dispatch<SetStateAction<boolean>>
}

export type MainDataProkersType = {
    id: number
    linkTo: string
    title: string
    desc1: string[]
    desc2: string[]
    type: "Proker Utama" | "Proker Penunjang" | "Proker Gabungan"
}

export type MainDataMainType = {
    group: string
    university: string
    smester: string
    village: string
    district: string
}

export type MainDataTeamsType = {
    id: string
    name: string
    position: string
    faculty: string
    subFaculty: string
    social: {
        username: string
        link: string
    }
}

export type MainDataType = {
    main: MainDataMainType
    prokers: MainDataProkersType[]
    teams: MainDataTeamsType[]
}

export type OutletContextType = NavbarType & {
    storageImg: LoadDataImgType
    data: MainDataType
}