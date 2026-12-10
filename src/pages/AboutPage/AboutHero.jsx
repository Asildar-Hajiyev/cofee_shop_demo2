function AboutHero({ info }) {
  return (
    <div className="about-hero">
      <div className="about-hero-text">
        <span className="about-badge">Bizim Hekayəmiz</span>
        <h1 className="section-heading">
          {info?.name || 'Roast & Bloom'} — Hər fincanda diqqət və zövq
        </h1>
        <p>
          Biz 2021-ci ildən etibarən Bakıda specialty qəhvə mədəniyyətini paylaşırıq.
          Məqsədimiz sadəcə qəhvə təqdim etmək deyil, insanların sakitcə dincələ,
          işləyə və yaxşı söhbət edə biləcəyi səmimi bir məkan yaratmaqdır.
        </p>
      </div>
      <div className="about-hero-img-wrap">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80"
          alt="Kafe interyeri"
          className="about-hero-img"
        />
      </div>
    </div>
  );
}

export default AboutHero;
