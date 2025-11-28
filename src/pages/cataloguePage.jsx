import React from "react";
import CommonsProductThumbnail from "../components/commons/CommonsProductThumnail";
import { productsMock } from "../data/mock/productsMock";

const CataloguePage = () => {
  return (
    <div className="mx-auto ds-p-lg">
      {/* En-tête du catalogue */}
      <div className="text-center ds-mb">
        <h1 className="text-4xl font-bold text-primary mb-4">Notre Menu</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto ds-mb">
          Découvrez notre sélection de plats préparés avec des ingrédients frais
          et de qualité. Livraison rapide et service impeccable.
        </p>
      </div>

      {/* Grille des produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {productsMock.map((product) => (
          <CommonsProductThumbnail key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CataloguePage;
