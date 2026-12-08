"use client";

const ZIP = "/design/elpulsodelasdivisas/Pulso_BrandKit.zip";
const PDF = "/design/elpulsodelasdivisas/Pulso_BrandKit.pdf";

/**
 * "Descarga Brand kit": the link itself downloads the ZIP (assets), and the
 * click also starts a second download for the PDF version of the brand kit.
 */
export default function DownloadBrandKit() {
  return (
    <a
      href={ZIP}
      download
      onClick={() => {
        // Slight delay so the browser treats it as a separate download after the ZIP starts.
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = PDF;
          a.download = "Pulso_BrandKit.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }, 300);
      }}
      className="underline underline-offset-2 hover:text-[#1d1d1d] transition-colors"
    >
      Descarga Brand kit
    </a>
  );
}
