import { Award, Coffee, Heart } from 'lucide-react';

const ICONS = [Coffee, Award, Heart];

function StorySection({ features = [] }) {
  return (
    <section className="story-section">
      <div className="container">
        <div className="story-header">
          <h2 className="section-heading">Niyə Roast & Bloom?</h2>
          <p className="section-subtitle">
            Sadə bir fincan qəhvədən daha artığı — keyfiyyətə və rahatlığa verdiyimiz önəm.
          </p>
        </div>

        <div className="story-grid">
          {features.map((feature, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div key={feature.title} className="story-card">
                <div className="story-icon">
                  <Icon size={22} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StorySection;
