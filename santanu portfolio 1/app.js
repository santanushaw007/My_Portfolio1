// GSAP plugins are already loaded via CDN in the HTML file
const gsap = window.gsap // Declare gsap variable
const ScrollTrigger = window.ScrollTrigger // Declare ScrollTrigger variable

//gsap.registerPlugin(ScrollTrigger);

//                                    // Loader Animation
// const loaderTimeline = gsap.timeline();

// loaderTimeline.to('.loader-progress', {
//   width: '100%',
//   duration: 2,
//   ease: 'power1.inOut'
// }).to('.loader', {
//   y: '-100%',
//   duration: 1,
//   ease: 'power1.inOut',
//   delay: 0.5
// });

// // Navbar Animation
// gsap.to('nav', {
//   y: 0,
//   duration: 1,
//   ease: 'power1.out',
//   delay: 2.5
// });

// // Section Animations
// gsap.utils.toArray('section').forEach(section => {
//   gsap.from(section, {
//     opacity: 0,
//     y: 50,
//     duration: 1,
//     ease: 'power1.out',
//     scrollTrigger: {
//       trigger: section,
//       start: 'top 80%',
//       toggleActions: 'play none none none'
//     }
//   });
// });

// // Smooth Scrolling for Anchor Links
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//   anchor.addEventListener('click', function(e) {
//     e.preventDefault();
//     const target = document.querySelector(this.getAttribute('href'));
//     if (target) {
//       gsap.to(window, {
//         scrollTo: target.offsetTop,
//         duration: 1,
//         ease: 'power1.inOut'
//       });
//     }
//   });
// });                                                  

// Mobile Menu Management
const mobileMenu = document.getElementById('mobile-menu');
const menuToggle = document.getElementById('menuToggle');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
  menuToggle.classList.toggle('active');
  //preven body scroll when mobile menu is open
  if (mobileMenu.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }  
});
// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.style.overflow = '';
  });
});
// End of Mobile Menu Management


//loading screen
// (Removed duplicate initanimations - single implementation kept at file end)
// LOADING SCREEN ANIMATION
function initLoader() 
{
    const loader = document.querySelector('.loader');
    const loaderText = document.querySelector('.loader-text');
    const loaderProgress = document.querySelector('.loader-progress');
    
    //animation loader text
    gsap.fromTo(loaderText, 
        {opacity: 0},
        {opacity: 1, duration: 0.7, ease: 'power2.Out'}
    )
    
    //animation loader progress bar
    gsap.to(loaderProgress, {
        width: '100%',
        duration: 2,
        ease: 'power2.inOut',
        onComplete: () => {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.7,
                onComplete: () => {
                    loader.style.display = 'none';
                    initanimations() // Initialize other animations after loader
                }
            });
        }
    });
}
  
// Start loader animation on window load
window.addEventListener("load", initLoader);

// initialize all animations 
function initanimations() {
   //navigation bar animation
   gsap.to("nav", {
       y: 0,
       duration: 0.7,
       ease: 'power3.out'
   })

   //hero section animation
   const heroT1 = gsap.timeline();
   heroT1
       .to('.hero-title',{
        opacity: 1,
        filter:'blur(0px)',
        y: 0,
        duration: 1.2,
        ease: 'power3.out'
       })
         .to('.hero-subtitle',{
         opacity: 1,
         filter:'blur(0px)',
         y: 0,
         duration: 0.8,
        ease: 'power3.out'
         }, '-=0.3')
        .to('.hero-description',{ 
        opacity: 1,
        filter:'blur(0px)',
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
        }, '-=0.3')
        .to('.cta-button',{ 
        opacity: 1,
        filter:'blur(0px)',
        y: 0,
        duration: 1,
        ease: 'power3.out'
        }, '-=0.3')
        .to('.hero-image',{ 
        opacity: 1,
        filter:'blur(0px)',
        y: 0,
        duration: 1,
        ease: 'power3.out'
        }, '-=0.6')
        .to('.box-icons',{
         opacity: 1,
         filter:'blur(0px)',
         y: 0,
         duration: 1,
         ease: 'power3.out'
       }, '-=0.6');
}