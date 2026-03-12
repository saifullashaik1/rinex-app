import './index.css'
function FeatureCards({ feature }) {
  return (
    <div className="col-lg-4 col-md-6 col-sm-12 mb-4">

      <div className="feature-card">
  <img src={feature.icon} alt={feature.title}/>
  <h4>{feature.title}</h4>
  <p>{feature.description}</p>
</div>

    </div>
  );
}

export default FeatureCards;