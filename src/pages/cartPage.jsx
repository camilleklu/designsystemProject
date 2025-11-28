// pages/CartPage.jsx
import CommonsButton from "../components/commons/CommonsButton";
import CommonsProductCart from "../components/commons/CommonsProductCart";
import { Link } from "react-router-dom";
import { productsMock } from "../data/mock/productsMock";

// Données statiques pour le résumé
const cartSummary = {
  subtotal: 58.3,
  discount: 5.83,
  deliveryFee: 5.0,
  total: 57.47,
};

const CartPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">Panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Articles du panier */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Vos articles (3)</h2>
              <button className="text-red-500 hover:text-red-700 text-sm font-medium">
                Vider le panier
              </button>
            </div>

            {/* Utilisation de CommonsProductCart */}
            <CommonsProductCart />

            {/* Code promo */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Code promo</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Entrez votre code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <CommonsButton className="whitespace-nowrap">
                  Appliquer
                </CommonsButton>
              </div>
            </div>
          </div>
        </div>

        {/* Résumé de commande */}
        <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
          <h2 className="text-xl font-semibold mb-6">Résumé de commande</h2>

          {/* Détails des prix */}
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-600">
              <span>Sous-total</span>
              <span>{cartSummary.subtotal.toFixed(2)}€</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Réduction (10%)</span>
              <span>-{cartSummary.discount.toFixed(2)}€</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Frais de livraison</span>
              <span>{cartSummary.deliveryFee.toFixed(2)}€</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-secondary">
                {cartSummary.total.toFixed(2)}€
              </span>
            </div>
          </div>

          {/* Boutons d'action */}
          <CommonsButton isLarge className="w-full mb-4">
            Procéder au paiement
          </CommonsButton>

          <Link to="/catalogue">
            <CommonsButton variant="outline" className="w-full">
              Continuer mes achats
            </CommonsButton>
          </Link>

          {/* Informations de livraison */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
              <span>🚚</span>
              Informations de livraison
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Livraison estimée :</span>
                <span className="font-semibold">30-45 min</span>
              </div>
              <div className="flex justify-between">
                <span>Zone de livraison :</span>
                <span className="font-semibold">10km autour</span>
              </div>
              <div className="flex justify-between">
                <span>Mode de retrait :</span>
                <span className="font-semibold">Livraison/À emporter</span>
              </div>
            </div>
          </div>

          {/* Sécurité */}
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span>🔒</span>
            <span>Paiement 100% sécurisé</span>
          </div>
        </div>
      </div>

      {/* Section produits recommandés */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Vous aimerez aussi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productsMock.slice(3, 6).map((product) => (
            <Link
              key={product.id}
              to={`/catalogue/${product.id}`}
              className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
            >
              <div className="w-full h-32 mb-3">
                <img
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <h3 className="font-semibold text-primary mb-1">
                {product.title}
              </h3>
              <p className="text-secondary font-bold">{product.price}€</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
