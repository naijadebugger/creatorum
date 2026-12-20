function CreatorLinksPage() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-lg text-[#1F7F5C]" aria-hidden="true">
        ↗
      </div>
      <h2 className="text-lg font-semibold text-gray-900">Your links</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
        Keep your important destinations together so your audience can find your work, channels and other pages.
      </p>
      <p className="mt-5 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-500">
        No creator links have been added yet.
      </p>
    </section>
  )
}

export default CreatorLinksPage
