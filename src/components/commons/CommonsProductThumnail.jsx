import React from "react";
import { Link } from "react-router-dom";
import StarSvg from "../svg/StarSvg";

const CommonsProductThumbnail = ({ product }) => {
  return (
    <Link
      to={`/catalogue/${product.id}`}
      className="group block bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-secondary transition-all duration-300 overflow-hidden"
    >
      {/* Image du produit */}
      <div className="relative overflow-hidden">
        <img
          src={product.images[0].src}
          alt={product.images[0].alt}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Contenu de la carte */}
      <div className="ds-p">
        {/* Titre et prix */}
        <div className="flex justify-between items-start ds-mb">
          <h3 className="font-semibold text-lg text-primary group-hover:text-secondary transition-colors">
            {product.title}
          </h3>
          <span className="font-bold text-secondary text-lg">
            {product.price}€
          </span>
        </div>

        {/* Avis */}
        <div className="flex items-center ds-mb">
          <div className="flex">
            {[...Array(5)].map((_, index) => (
              <StarSvg key={index} className="w-4 h-4" />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            ({product.reviews} avis)
          </span>
        </div>

        {/* Description courte */}
        <p className="text-gray-600 text-sm ds-mb line-clamp-2">
          {product.description}
        </p>

        {/* Catégorie */}
        <div className="flex justify-between items-center">
          <span className="inline-block bg-gray-100 text-gray-700 ds-p-sm rounded text-xs">
            {product.category}
          </span>
          <span className="text-primary group-hover:text-secondary font-medium text-sm transition-colors">
            Voir détails →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CommonsProductThumbnail;
