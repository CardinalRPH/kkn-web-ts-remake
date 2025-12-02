import type { MainDataMainType, MainDataProkersType } from "../../types"


type Mid1ComponentType = {
    dataProker:MainDataProkersType
    dataMain:MainDataMainType
}

const Mid1Component = ({ dataMain, dataProker }:Mid1ComponentType) => {
    return (
        <div className=" bg-softCream flex text-softBlack2 flex-col md:flex-row justify-center py-5 px-8 min-h-96 font-roboto">
            <div className=" py-2 basis-2/5">
                <p>{dataProker.title}</p>
                <p>{dataProker.type}</p>
                <p>{dataMain.group.replace(" <br/> ", " ")}</p>
                <p>{dataMain.university}</p>
                <p>{dataMain.smester}</p>
                <p>{`${dataMain.village}, ${dataMain.district}`}</p>
            </div>
            <div className=" py-2 md:px-10 basis-3/5 font-roboto">
                {dataProker.desc1.map((item, index) => (
                    <p className="py-1" key={index}>
                        {item}
                    </p>
                ))}
            </div>
        </div>
    )
}

export default Mid1Component