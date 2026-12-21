// Set this to the public Measurement ID of the TechStore web stream.
const measurementId = "";

if (/^G-[A-Z0-9]+$/.test(measurementId) && location.protocol === "https:") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  document.head.append(tag);
}
