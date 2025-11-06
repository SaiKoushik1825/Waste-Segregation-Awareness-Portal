import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
return (
<div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}> <h2>♻️ Sustainable Waste Segregation Guide</h2> <p>
Welcome to <strong>WasteWise</strong> — a platform promoting cleaner, greener
cities through proper waste segregation. Understand the difference between dry
and wet waste, explore eco-friendly practices, and make every disposal count
toward a sustainable future (SDG 11 – Sustainable Cities and Communities). </p>

  {/* Dry Waste Section */}
  <section style={{ marginTop: '30px' }}>
    <h3>🌿 Dry Waste</h3>
    <p>
      Dry waste includes non-biodegradable materials that can be recycled or reused.
      Keeping them clean and separate ensures effective recycling and reduces
      landfill accumulation.
    </p>
    <ul>
      <li>Plastic bottles, containers, and wrappers</li>
      <li>Paper, newspapers, and cardboard boxes</li>
      <li>Metal cans and aluminum foils</li>
      <li>Glass jars and bottles</li>
    </ul>
    {/* <img
      src="https://via.placeholder.com/400x200?text=Dry+Waste"
      alt="Dry Waste Examples"
      style={{
        width: '100%',
        maxWidth: '400px',
        borderRadius: '10px',
        margin: '10px 0',
      }}
    /> */}
    <p>
      🔗 Learn more:{' '}
      <a
        href="https://swachhbharatmission.gov.in/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Swachh Bharat Mission – Dry Waste Guidelines
      </a>
    </p>
  </section>

  {/* Wet Waste Section */}
  <section style={{ marginTop: '30px' }}>
    <h3>🌱 Wet Waste</h3>
    <p>
      Wet waste is biodegradable organic matter that decomposes naturally.
      Composting wet waste reduces methane emissions and produces nutrient-rich
      compost for gardens.
    </p>
    <ul>
      <li>Food scraps, fruit and vegetable peels</li>
      <li>Garden leaves and grass cuttings</li>
      <li>Cooked food leftovers</li>
      <li>Used tea bags and coffee grounds</li>
    </ul>
    {/* <img
      src="https://via.placeholder.com/400x200?text=Wet+Waste"
      alt="Wet Waste Examples"
      style={{
        width: '100%',
        maxWidth: '400px',
        borderRadius: '10px',
        margin: '10px 0',
      }}
    /> */}
    <p>
      🔗 Learn more:{' '}
      <a
        href="https://www.unep.org/"
        target="_blank"
        rel="noopener noreferrer"
      >
        United Nations Environment Programme – Waste Management
      </a>
    </p>
  </section>

  {/* Extra Resources and Tools */}
  <section style={{ marginTop: '40px' }}>
    <p>
      Want to test your knowledge or get personalized disposal advice? Try our
      interactive features:
    </p>
    <ul>
      <li>
        🧩 <Link to="/quiz">Take the Waste Segregation Quiz</Link>
      </li>
      <li>
        🤖 <Link to="/chat">Ask the AI Chatbot for disposal tips</Link>
      </li>
    </ul>
  </section>
</div>


);
};

export default Home;
