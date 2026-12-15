 import React from 'react';
 const Hero =()=>{
 return(
        
        
        
<section class="container-x mx-auto flex flex-col items-center gap-10 px-6 py-10 lg:flex-row lg:justify-between">

  <div class="hero-content relative z-10">

    <h1 class="flex flex-col font-serif text-[64px] leading-[1.1] text-ink">

      Baked with

      <span class="love text-[140px] leading-[0.95] font-serif text-primary">
        Love,
      </span>

      Made for

      <span class="you text-[140px] leading-[0.95] font-serif text-primary">
        You!
      </span>

    </h1>

    <p class="mt-6 max-w-[380px] font-sans text-[17px] leading-[1.65] text-body">
      Every bite is a perfect blend of fresh
      ingredients and pure happiness.
    </p>

    <div class="mt-4 flex flex-row  items-center gap-4">

      <button class="rounded-full bg-primary px-8 py-5 font-sans font-semibold text-white shadow-lg transition hover:bg-primary-dark">
        Order Now
      </button>

      <button class="flex items-center gap-3 rounded-full border border-primary/30 px-9 py-5 font-sans font-medium text-ink transition hover:bg-lavender">
        ▶ Our Menu
      </button>

    </div>

  </div>

  <div class="hero-image relative mx-auto w-full max-w-[780px]">

    <div class="image-bg absolute inset-[2%] rotate-[-5deg] rounded-[35%_15%_25%_20%] bg-blob">
    </div>

    <img
      src="hero-cake.jpg"
      class="relative z-10 h-auto w-full object-contain"
      alt="Chocolate cake"
    />

  </div>

</section>

    )
 }
  export default Hero






