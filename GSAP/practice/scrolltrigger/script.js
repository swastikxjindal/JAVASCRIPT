gsap.from("#page1 #circle", {
    scale:0,
    delay:1,
    duration:2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page1 #circle",
        scroller:"body",
        markers:true,
        start: "top 40%",
        end: "top 30%",
        scrub:2
    }
})
gsap.from("#page2 #circle", {
    scale:0,
    delay:1,
    duration:2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page2 #circle",
        scroller:"body",
        markers:true,
        start: "top 60%",
        end: "bottom 40%",
        scrub:2
    }
})
gsap.from("#page3 #circle", {
    scale:0,
    delay:1,
    duration:2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page3 #circle",
        scroller:"body",
        markers:true,
        start: "top 60%",
        end: "top 50%",
        scrub:2
    }

})