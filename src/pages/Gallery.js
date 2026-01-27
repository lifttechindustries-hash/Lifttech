import React from 'react';
import SectionHead from '../components/SectionHead';

const galleryImages = [
  { id: 1, title: 'Modern Residential Lift', category: 'Residential' },
  { id: 2, title: 'Commercial Passenger Elevator', category: 'Commercial' },
  { id: 3, title: 'Panoramic Glass Lift', category: 'Residential' },
  { id: 4, title: 'Hospital Elevator', category: 'Commercial' },
  { id: 5, title: 'Villa Lift Installation', category: 'Residential' },
  { id: 6, title: 'Freight Elevator', category: 'Commercial' },
  { id: 7, title: 'Capsule Lift', category: 'Residential' },
  { id: 8, title: 'Industrial Elevator', category: 'Commercial' },
  { id: 9, title: 'Luxury Home Lift', category: 'Residential' },
  { id: 10, title: 'Office Building Elevator', category: 'Commercial' },
  { id: 11, title: 'Modern Lift Design', category: 'Residential' },
  { id: 12, title: 'Shopping Mall Elevator', category: 'Commercial' },
];

function Gallery() {
  return (
    <section className="section" id="gallery">
      <SectionHead
        title="Our Gallery"
        copy="Explore our portfolio of premium elevator installations across residential and commercial projects. Each installation showcases our commitment to quality, design, and innovation."
      />
      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <div key={image.id} className="gallery-item">
            <div className="gallery-image">
              <div className="gallery-placeholder">
                <span>Coming Soon</span>
              </div>
            </div>
            <div className="gallery-overlay">
              <h3>{image.title}</h3>
              <p>{image.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
