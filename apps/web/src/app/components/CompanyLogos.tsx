import Image from "next/image";

const logoAssets = {
  robi: "https://commons.wikimedia.org/wiki/Special:FilePath/Robi_Axiata_logo.svg",
  grameenphone: "https://commons.wikimedia.org/wiki/Special:FilePath/Grameenphone_Logo_GP_Logo.svg",
  bmw: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW.svg",
  mercedes: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-Benz_Star_(1969-1986,_2025-).svg",
  britishCouncil: "https://commons.wikimedia.org/wiki/Special:FilePath/British_Council_logo_2020.svg",
};

export default function CompanyLogos() {
  return (
    <section className="company-logos-section" aria-label="Companies BytNext has worked with">
      <p>COMPANIES WE’VE WORKED WITH</p>
      <div className="company-logos">
        <div className="company-logo company-logo-robi"><Image src={logoAssets.robi} alt="Robi" width={100} height={81} unoptimized /></div>
        <div className="company-logo company-logo-gp"><Image src={logoAssets.grameenphone} alt="" width={42} height={40} unoptimized /><span>grameenphone</span></div>
        <div className="company-logo company-logo-bmw"><Image src={logoAssets.bmw} alt="BMW" width={64} height={64} unoptimized /></div>
        <div className="company-logo company-logo-mercedes"><Image src={logoAssets.mercedes} alt="Mercedes-Benz" width={64} height={64} unoptimized /></div>
        <div className="company-logo company-logo-british"><Image src={logoAssets.britishCouncil} alt="British Council" width={190} height={56} unoptimized /></div>
      </div>
    </section>
  );
}
