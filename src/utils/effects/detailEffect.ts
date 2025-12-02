import gsap from "gsap"
import type { RefObject } from "react"


const detailEffect = (container1Ref: RefObject<HTMLElement | null>, botContainerRef: RefObject<HTMLElement | null>) => {
    const img1Ref = container1Ref.current?.querySelector<HTMLElement>("#imgRef")
    const textRef = container1Ref.current?.querySelector("#textRef")
    const botImgRef = botContainerRef.current?.querySelector<HTMLElement>("#botImgRef")
    if (img1Ref && textRef && botImgRef) {
        const backdropRef = botImgRef.querySelector<HTMLElement>("#backdropRef")
        gsap.to(img1Ref, {
            scrollTrigger: {
                trigger: container1Ref.current,
                start: 'top 230px',
                end: `${img1Ref.offsetHeight} center`,
                // markers: true,
                scrub: true,
            },
            scale: 0.80
        })
        gsap.to(textRef, {
            scrollTrigger: {
                trigger: container1Ref.current,
                start: 'top 230px',
                end: `${img1Ref.offsetHeight} center`,
                // markers: true,
                scrub: true,
            },
            translateY: '20rem',
        })
        gsap.to(backdropRef, {
            scrollTrigger: {
                trigger: botContainerRef.current,
                start: 'top center',
                end: `${(botImgRef.offsetHeight) / 2}px center`,
                scrub: true,
                // markers: true,
                onUpdate: (self) => {
                    const brightnessValue = self.progress * 0.5;
                    if(backdropRef) {
                        backdropRef.style.backdropFilter = `brightness(${1 - brightnessValue})`;
                    }
                }
            },
            ease: 'power4.inOut'
        });
    }
}

export default detailEffect