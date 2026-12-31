const publications = [
  {
    title: "AIM-E: AI-Driven Inspection for Manufacturing on the Edge",
    authors: ["Cheng Chen", "Paul M. Johns"],
    venue:
      "Proceedings of the ASME 2025 International Design Engineering Technical Conferences and Computers and Information in Engineering Conference (IDETC/CIE 2025), Anaheim, CA, August 17–20, 2025",
    paperNumber: "DETC2025-166356",
    url: "https://asmedigitalcollection.asme.org/IDETC-CIE/proceedings-abstract/IDETC-CIE2025/89206/1225761",
    summary:
      "Small and medium manufacturers lose money to defective parts, but automated inspection systems are often too expensive for them. This paper tests whether low-cost edge devices can do the job: we deployed lightweight MobileNet and YOLO convolutional neural networks on Raspberry Pi boards to detect defects in metal castings, and measured accuracy, inference time and computing cost. We compared fine-tuning with transfer learning and measured how post-training dynamic quantization affects speed and accuracy. MobileNetV3 Small gave the best balance of accuracy and real-time speed, showing that quality control with computer vision can run on inexpensive hardware on the shop floor, without sending images to the cloud.",
    keywords: [
      "Defect Detection",
      "Computer Vision",
      "Edge Computing",
      "CNNs",
      "MobileNet",
      "YOLO",
      "Raspberry Pi",
    ],
  },
];

const Research = () => (
  <section aria-labelledby="research" className="py-10">
    <div className="text-center mb-6">
      <h2
        id="research"
        className="scroll-mt-24 text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
      >
        Research &amp; Publications
      </h2>
    </div>
    <p className="py-3 text-lg leading-relaxed text-professional-offwhite/90">
      Alongside client work, I&apos;ve pursued a PhD in Industrial &amp; Systems Engineering at the University of
      Alabama in Huntsville, currently on hold. My research looks at bringing affordable AI and computer vision to
      small and medium manufacturers by running models on low-cost edge devices instead of expensive proprietary
      systems or the cloud.
    </p>
    {publications.map((pub) => (
      <article
        key={pub.paperNumber}
        className="p-6 sm:p-8 bg-professional-darkgrey/90 rounded-2xl my-4 border border-professional-midgrey/80 border-l-4 border-l-professional-yellow shadow-xl"
      >
        <h3 className="text-2xl font-bold text-professional-yellow leading-snug">
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {pub.title}
          </a>
        </h3>
        <p className="mt-2 text-lg">
          {pub.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ", "}
              {author === "Paul M. Johns" ? (
                <span className="font-semibold text-white">{author}</span>
              ) : (
                author
              )}
            </span>
          ))}
        </p>
        <p className="mt-1 text-professional-silver italic">{pub.venue}</p>
        <p className="mt-1 text-sm text-professional-silver">Paper No. {pub.paperNumber}</p>
        <p className="py-4 text-base sm:text-lg leading-relaxed text-professional-offwhite/90">
          {pub.summary}
        </p>
        <ul className="flex flex-wrap gap-2">
          {pub.keywords.map((kw) => (
            <li
              key={kw}
              className="text-xs sm:text-sm px-3 py-1 rounded-full bg-black/50 border border-professional-midgrey text-professional-silver"
            >
              {kw}
            </li>
          ))}
        </ul>
        <a
          href={pub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block font-semibold text-professional-yellow hover:text-professional-darkyellow hover:underline"
        >
          View on the ASME Digital Collection →
        </a>
      </article>
    ))}
  </section>
);

export default Research;
