import FeatureCards from "./FeatureCards";
import './index.css'
const featuresData = [
  {
    id: 1,
    title: "Artificial Intelligence",
    description: "Build smart AI powered applications.",
    icon: "https://cdn-icons-png.flaticon.com/512/2103/2103832.png"
  },
  {
    id: 2,
    title: "Machine Learning",
    description: "Learn algorithms that allow machines to learn.",
    icon: "https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
  },
  {
    id: 3,
    title: "Web Development",
    description: "Build modern websites using React.",
    icon: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
  }
];

function Features() {
  return (
    <section className="features-section">

      <div className="container">

        <h2 className="section-title">Our Programs</h2>

       <div className="features-grid">
  {featuresData.map(feature => (
    <FeatureCards key={feature.id} feature={feature}/>
  ))}
</div>

      </div>

    </section>
  );
}

export default Features;