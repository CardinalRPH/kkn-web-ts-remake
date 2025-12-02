import gsap from "gsap"
import type { RefObject } from "react";

const navbarEffect = (navState:boolean, navRef:RefObject<HTMLElement|null>, navTextEl:NodeListOf<Element>) => {
    if (navState) {
        gsap.to(navRef, {
            opacity: 1,
            translateY: 0,
            transition: '0.5s',
            ease: 'power4.inOut',
            onComplete: () => {
                navTextEl.forEach(element => {
                    gsap.fromTo(element, {
                        opacity: 0,
                        transition: '0.5s',
                        y: 150,
                    }, {
                        y: 0,
                        opacity: 1,
                        transition: '0.5s',
                        ease: 'power4.out'
                    })
                });
            }
        })
    } else {
        navTextEl.forEach(element => {
            gsap.fromTo(element, {
                opacity: 1,
                y: 0
            }, {
                y: -150,
                opacity: 0,
                ease: 'power4.out',
                onComplete: () => {
                    gsap.to(navRef, {
                        translateY: '-100vh',
                        transition: '0.5s',
                        ease: 'power4.inOut',
                    })
                }
            })
        });

    }

    const navColor1= 'bg-softYellow'
    const navColor2= 'bg-softGreen'
    const navColor3= 'bg-softBlue'
    const defaultBg = 'bg-softCream'
    navTextEl[0].addEventListener('mouseenter', () => {
        navRef.current?.classList.remove(defaultBg);
        navRef.current?.classList.add(navColor1)
    })
    navTextEl[0].addEventListener('mouseout', () => {
        navRef.current?.classList.remove(navColor1)
        navRef.current?.classList.add(defaultBg);
    })
    navTextEl[1].addEventListener('mouseenter', () => {
        navRef.current?.classList.remove(defaultBg);
        navRef.current?.classList.add(navColor2)
    })
    navTextEl[1].addEventListener('mouseout', () => {
        navRef.current?.classList.remove(navColor2)
        navRef.current?.classList.add(defaultBg);
    })
    navTextEl[2].addEventListener('mouseenter', () => {
        navRef.current?.classList.remove(defaultBg);
        navRef.current?.classList.add(navColor3)
    })
    navTextEl[2].addEventListener('mouseout', () => {
        navRef.current?.classList.remove(navColor3)
        navRef.current?.classList.add(defaultBg);
    })

}

export default navbarEffect