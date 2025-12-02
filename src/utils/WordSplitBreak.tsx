import React from "react";
const WordSplitBreak = (name:string, size = 0) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return (
            <>
                {parts.map((item, index) => {
                    if (index >= size) {
                        return (
                            <React.Fragment key={index}>
                                {item}
                                < br />
                            </React.Fragment>
                        )
                    }

                })}
            </>
        );
    }
    return name;

}

export default WordSplitBreak