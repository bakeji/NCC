const SUBSTACK_URL = process.env.NEXT_PUBLIC_SUBSTACK_URL // e.g. https://yourchurch.substack.com

export default function Subscribe() {
  return (
    <section className="bg-[#FAFAFA] p-15 flex flex-col items-center justify-center gap-5 text-center max-md:p-5 relative">
      <div>
        <h1 className="font-heading">Stay Connected</h1>
        <p className="mt-2 text-[#1E1E1ECC] font-secondary">
          Get weekly devotionals and church updates delivered to your inbox
        </p>
      </div>

      {SUBSTACK_URL && (
        <iframe
          src={`${SUBSTACK_URL.replace(/\/$/, '')}/embed`}
          title="Subscribe to our newsletter"
          width="480"
          height="150"
          className="w-full max-w-120 rounded-lg bg-white"
          style={{ border: '0.5px solid #C9C9C9' }}
          scrolling="no"
          loading="lazy"
        />
      )}
    </section>
  )
}