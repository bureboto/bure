const ZIP = "/design/elpulsodelasdivisas/Pulso_BrandKit.zip";

/**
 * "Descarga Brand kit": a single download. The ZIP bundles the assets and the
 * PDF version of the brand kit (Pulso_Assets/Pulso_BrandKit.pdf), since browsers
 * like Safari block a second download triggered from the same click.
 */
export default function DownloadBrandKit() {
  return (
    <a href={ZIP} download className="underline underline-offset-2 hover:text-[#1d1d1d] transition-colors">
      Descarga Brand kit
    </a>
  );
}
