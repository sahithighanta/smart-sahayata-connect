export function Footer() {
  return (
    <footer className="mt-24 border-t bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <h4 className="text-lg font-bold">Sachivalayam Schemes</h4>
          <p className="mt-2 text-sm opacity-80">
            A community service initiative to make every welfare scheme discoverable for every citizen.
          </p>
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider opacity-70">Quick Links</h5>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a href="/check" className="hover:underline">Check Eligibility</a></li>
            <li><a href="/schemes" className="hover:underline">Browse Schemes</a></li>
            <li><a href="/admin" className="hover:underline">Admin Panel</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider opacity-70">Resources</h5>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a href="https://gramawardsachivalayam.ap.gov.in/" target="_blank" rel="noreferrer" className="hover:underline">GSWS Portal</a></li>
            <li><a href="https://www.india.gov.in/" target="_blank" rel="noreferrer" className="hover:underline">India.gov.in</a></li>
            <li><a href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer" className="hover:underline">MyScheme</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider opacity-70">Contact</h5>
          <p className="mt-2 text-sm opacity-80">Toll-free: 1902<br/>support@sachivalayam.ap.gov.in</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} Sachivalayam Schemes · Community Service Project Demo
      </div>
    </footer>
  );
}
