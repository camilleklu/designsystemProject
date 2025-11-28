// components/commons/CommonsProductCart.jsx
import { productsMock } from "../../data/mock/productsMock";

const CommonsProductCart = () => {
  // Utiliser les 3 premiers produits de vos mocks
  const demoItems = productsMock.slice(0, 1).map((product, index) => ({
    ...product,
    quantity: index + 1, // Quantité différente pour chaque produit
  }));

  return (
    <div className="space-y-6">
      {demoItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100"
        >
          {/* Image */}
          <div className="w-24 h-24 flex-shrink-0">
            <img
              src={item.images[0].src}
              alt={item.images[0].alt}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Détails du produit */}
          <div className="flex-grow">
            <h3 className="font-semibold text-lg text-primary mb-1">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm mb-2 line-clamp-1">
              {item.description}
            </p>
            <div className="flex items-center justify-between">
              <p className="text-secondary font-bold text-lg">{item.price}€</p>
              <span className="text-sm text-gray-500">
                {item.reviews} avis ⭐
              </span>
            </div>
          </div>

          {/* Contrôles quantité */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                -
              </button>
              <span className="w-8 text-center font-medium text-lg">
                {item.quantity}
              </span>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                +
              </button>
            </div>
            <p className="text-sm font-semibold text-primary">
              Total: {(item.price * item.quantity).toFixed(2)}€
            </p>
          </div>

          {/* Supprimer */}
          <button className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default CommonsProductCart;
