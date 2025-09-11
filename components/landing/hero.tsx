export function Hero() {
  return (
    <div className="relative">
      {/* Background Image - covers header and hero */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/Hero section.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          top: "-4rem", // Extend above to cover header
          height: "calc(100vh + 4rem)",
        }}
      />
      
      <section className="relative h-screen">
        {/* Empty section - just for spacing, content moved to HeroContent */}
      </section>
    </div>
  )
}
