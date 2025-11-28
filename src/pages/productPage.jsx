import StarSvg from "../components/svg/StarSvg";
import CommonsBreadcrumb from "../components/commons/commonsBreadcrumb";
import CommonsButton from "../components/commons/CommonsButton";
import CommonsSelections from "../components/commons/CommonsSelections";
import CommonsImageGallery from "../components/commons/CommonsImageGallery";
import { productsMock } from "../data/mock/productsMock";
import { useParams } from "react-router-dom";

const ProductPage = () => {
  const { productId } = useParams();
  const product = productsMock.find((p) => p.id === parseInt(productId));

  if (!product) {
    return <div>Produit non trouvé</div>;
  }

  return (
    <div>
      <nav className="mx-auto ds-p flex max-w-2xl items-center space-x-1 list-none lg:max-w-7xl">
        <CommonsBreadcrumb>Menu</CommonsBreadcrumb>
        <CommonsBreadcrumb>{product.category}</CommonsBreadcrumb>
      </nav>

      <CommonsImageGallery images={product.images} />

      {/* Partie de la description */}

      <div className="mx-auto ds-mt max-w-xs ds-pb grid grid-cols-1 lg:grid-cols-5 lg:max-w-6xl lg:gap-2">
        {/* Titre */}
        <div className="order-1 lg:order-none lg:col-span-3 lg:row-start-1">
          <h1 className="font-bold text-2xl font-medium text-primary mb-1 lg:text-3xl">
            {product.title}
          </h1>
        </div>

        {/* Prix */}
        <div className="order-2 lg:order-none lg:col-span-2 lg:col-start-4 lg:row-start-1">
          <span className="text-lg font-bold text-secondary lg:text-xl">
            {product.price} €
          </span>
        </div>

        {/* Avis */}
        <div className="order-3 lg:order-none lg:col-span-2 lg:col-start-4 lg:row-start-2">
          <h3 className="ds-mt ds-mb text-sm font-medium text-primary">Avis</h3>
          <div className="flex flex-row">
            <StarSvg />
            <StarSvg />
            <StarSvg />
            <StarSvg />
            <StarSvg />
            <p className="text-blue-900 ds-ml">{product.reviews} Avis</p>
          </div>
        </div>

        {/* Description principale */}
        <div className="order-4 lg:order-none lg:col-span-3 lg:col-start-1 lg:row-start-2">
          <p className="text-sm font-medium text-primary lg:text-base lg:leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Points forts */}
        <div className="order-5 lg:order-none lg:col-span-3 lg:row-span-2 lg:col-start-1 lg:row-start-3">
          <ul className="list-disc list-inside list-none ds-mt text-sm font-medium text-primary">
            <h3 className="ds-mt ds-mb text-sm font-medium text-primary">
              Points forts
            </h3>
            {product.highlights.map((highlight, index) => (
              <li key={index} className="ds-mb">
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Sélection de sushis */}
        <CommonsSelections
          children={product.variantsTitle}
          options={product.variants}
        />

        {/* Bouton */}
        <div className="order-8 ds-mt ds-mb lg:order-none lg:col-span-2 lg:col-start-4 lg:row-start-5">
          <CommonsButton
            onClick={() => alert("Fonctionnalité panier à implémenter")}
            isLarge
          >
            Ajouter au panier
          </CommonsButton>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
