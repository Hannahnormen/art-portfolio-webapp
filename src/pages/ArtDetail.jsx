import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function ArtDetail({ artworks }) {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("30x40");
  const [quantity, setQuantity] = useState(1);
  

  const prices = { "50x70": 450, "70x100": 750 };
  const art = artworks?.find(a => a.id === parseInt(id));
  const totalPrice = prices[selectedSize] * quantity;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!art) return <div style={{ padding: "200px", textAlign: "center" }}>Motiv hittades inte.</div>;


  return (
    <div className="art-detail-page">
      <div className="detail-container">
        <div className="detail-image">
          <img src={art.image} alt={art.title} onContextMenu={e => e.preventDefault()} />
        </div>

        <div className="detail-content">
          <Link to="/art" className="back-link">← Back to Gallery</Link>
          <h1>{art.title}</h1>
          <p className="price">{totalPrice} SEK</p>
          
          <div className="selection-area" style={{ display: 'flex', gap: '20px', margin: '30px 0' }}>
            <div style={{ flex: 2 }}>
              <label style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', marginBottom: '8px' }}>Size</label>
              <select value={selectedSize} onChange={e => setSelectedSize(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #eee' }}>
                <option value="30x40">30x40 cm</option>
                <option value="50x70">50x70 cm</option>
                <option value="70x100">70x100 cm</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', marginBottom: '8px' }}>Qty</label>
              <input type="number" min="1" value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} style={{ width: '100%', padding: '12px', border: '1px solid #eee', textAlign: 'center' }} />
            </div>
          </div>

          <a
            href={art.etsyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="order-btn"
          >
            Buy on Etsy
          </a>
        </div>
      </div>

    </div>
  );
}

export default ArtDetail;