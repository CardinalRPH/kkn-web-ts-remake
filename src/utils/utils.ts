export const fileNameSpliter = (fileName: string) => {
    const extension = fileName.split('.').pop()
    const name = fileName.substring(0, fileName.lastIndexOf("."));

    return { name, extension }
}
