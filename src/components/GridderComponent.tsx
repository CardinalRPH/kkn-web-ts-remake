import { faImage } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import React from "react"
import type { UriStorageCBType } from "../types"

const renderLoading = () => {
    return (
        <>
            <div className="max-w-screen-2xl mx-auto px-4 py-16 relative">
                <div className="flex flex-col md:flex-row gap-2">
                    <div className="flex flex-1 flex-col gap-2">
                        <div className="flex flex-1 flex-col">
                            {/* img_01 */}
                            <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72 animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                <FontAwesomeIcon size="2xl" icon={faImage} />
                            </div>
                        </div>
                        <div className="hidden md:flex flex-1 flex-row gap-2">
                            <div className="flex flex-1 flex-col">
                                {/* img_02 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream  bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                            <div className="hidden md:flex flex-1 flex-col">
                                {/* img_03 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                        <div className="hidden md:flex flex-1 flex-row gap-2">
                            <div className="flex flex-1 flex-col">
                                {/* img_04 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>

                            </div>
                            <div className="hidden md:flex flex-1 flex-col">
                                {/* img_05 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col">
                            {/* img_06 */}
                            <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                <FontAwesomeIcon size="2xl" icon={faImage} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* section_2 */}
            <div className="max-w-screen-2xl mx-auto px-4 py-16 lg:py-24 relative">
                <div className="flex flex-col md:flex-row gap-2">
                    <div className="flex flex-1 flex-col">
                        <div className="flex flex-1 flex-col">
                            {/* img_01 */}
                            <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                <FontAwesomeIcon size="2xl" icon={faImage} />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-1">
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                {/* img_02 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                            <div>
                                {/* img_03 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                            <div>
                                {/* img_04 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                            <div>
                                {/* img_05 */}
                                <div className="object-cover h-full photo-card min-h-96 min-w-52 xl:min-w-72  animate-pulse  text-softCream bg-slate-500 flex justify-center items-center">
                                    <FontAwesomeIcon size="2xl" icon={faImage} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}

type GridderComponentProps = {
    imgOnclick: (imgUri: string) => void
    imgAll: UriStorageCBType[]
}
const GridderComponent = ({ imgOnclick, imgAll }: GridderComponentProps) => {

    const renderGrid = () => {
        const imgData = imgAll
        const grids = []
        // eslint-disable-next-line react-hooks/immutability
        for (let idx = 0; idx < imgData.length; idx += 11) {
            const keyId = idx
            grids.push(
                <React.Fragment key={keyId}>
                    <div className="max-w-screen-2xl mx-auto px-4 py-16 relative">
                        <div className="flex flex-col md:flex-row gap-2">
                            <div className="flex flex-1 flex-col gap-2">
                                <div className="flex flex-1 flex-col">
                                    {/* img_01 */}
                                    <img onClick={() => imgOnclick(imgData[idx].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx].uri} />
                                </div>
                                <div className="hidden md:flex flex-1 flex-row gap-2">
                                    <div className="flex flex-1 flex-col">
                                        {/* img_02 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 1].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 1].uri} />
                                    </div>
                                    <div className="hidden md:flex flex-1 flex-col">
                                        {/* img_03 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 2].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 2].uri} />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col gap-2">
                                <div className="hidden md:flex flex-1 flex-row gap-2">
                                    <div className="flex flex-1 flex-col">
                                        {/* img_04 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 3].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 3].uri} />
                                    </div>
                                    <div className="hidden md:flex flex-1 flex-col">
                                        {/* img_05 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 4].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 4].uri} />
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col">
                                    {/* img_06 */}
                                    <img onClick={() => imgOnclick(imgData[idx + 5].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 5].uri} />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* section_2 */}
                    <div className="max-w-screen-2xl mx-auto px-4 py-16 lg:py-24 relative">
                        <div className="flex flex-col md:flex-row gap-2">
                            <div className="flex flex-1 flex-col">
                                <div className="flex flex-1 flex-col">
                                    {/* img_01 */}
                                    <img onClick={() => imgOnclick(imgData[idx + 6].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 6].uri} alt="" />
                                </div>
                            </div>
                            <div className="flex flex-1">
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        {/* img_02 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 7].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 7].uri} alt="" />
                                    </div>
                                    <div>
                                        {/* img_03 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 8].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 8].uri} alt="" />
                                    </div>
                                    <div>
                                        {/* img_04 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 9].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 9].uri} alt="" />
                                    </div>
                                    <div>
                                        {/* img_05 */}
                                        <img onClick={() => imgOnclick(imgData[idx + 10].uri)} className="object-cover h-full photo-card min-h-96" src={imgData[idx + 10].uri} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
        return grids
    }
    return (
        <div className="">
            {imgAll && imgAll.length > 0 ? renderGrid() : renderLoading()}
        </div>

    )
}
export default GridderComponent