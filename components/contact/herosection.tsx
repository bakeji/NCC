export default function HeroSection(){
    return(
        
      <section >
        {/* <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 70%, #C9A84C 0%, transparent 60%), radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 50%)",
          }}
        /> */}
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center">
          <span className="inline-block text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-4">
            We&apos;d Love to Hear from You
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Get in Touch with
            <br />
            <span className="text-[#C9A84C]">NCC Ifako</span>
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-xl mx-auto">
            Whether you have a question, need pastoral support, or want to get involved — our
            doors and inboxes are always open.
          </p>
        </div>
      </section>
    )
}