import pathStorage from "../configs/pathStorage";
import type { LoadDataImgType, UriStorageCBType } from "../types";

const modules = import.meta.glob<string>("../assets/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
});


const filterByFolder = (folder: string) => {
  return Object.fromEntries(
    Object.entries(modules).filter(([p]) => p.includes(`/${folder}/`))
  );
};

const getFileNameURI = (pathData: Record<string, string>): UriStorageCBType[] => {
  return Object.entries(pathData).map(([filePath, uri]) => {
    const ext = filePath.substring(filePath.lastIndexOf(".") + 1) || "";
    const fileName = filePath.substring(
      filePath.lastIndexOf("/") + 1,
      filePath.lastIndexOf(".")
    ) || "";

    return {
      fileName,
      ext,
      uri,
    };
  });
};

const loadDataImage: LoadDataImgType = {
  prokers: [
    { id: 1, file: getFileNameURI(filterByFolder(pathStorage.p1)) },
    { id: 2, file: getFileNameURI(filterByFolder(pathStorage.p2)) },
    { id: 3, file: getFileNameURI(filterByFolder(pathStorage.p3)) },
    { id: 4, file: getFileNameURI(filterByFolder(pathStorage.p4)) },
    { id: 5, file: getFileNameURI(filterByFolder(pathStorage.p5)) },
  ],
  teams: getFileNameURI(filterByFolder(pathStorage.team)),
  allImgs: getFileNameURI(filterByFolder(pathStorage.allImgs)),
};

export default loadDataImage;
