import React from "react";
import CommonsButton from "../components/commons/CommonsButton";
import { Link } from "react-router-dom";
import { featuresMock } from "../data/mock/featuresMock";
import { popularCategoriesMock } from "../data/mock/popularCategoriesMock";

function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-secondary to-primary text-white ds-p-lg">
        <div className="container mx-auto ds-p text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Food <span className="text-muted">Camille</span>
          </h1>
          <p className="text-xl md:text-2xl ds-mb max-w-2xl mx-auto">
            Commandez vos plats préférés en un clic et savourez l'excellence à
            domicile
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/catalogue">
              <CommonsButton
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Voir le menu
              </CommonsButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="ds-p-lg bg-gray-50">
        <div className="container mx-auto ds-p">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Pourquoi choisir Food Camille ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuresMock.map((feature, index) => (
              <div
                key={index}
                className="text-center ds-p-lg bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="ds-p-lg">
        <div className="container mx-auto ds-p">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Catégories Populaires
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez notre sélection de plats les plus appréciés
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCategoriesMock.map((category, index) => (
              <Link
                key={category.id}
                to={category.link}
                className="group block bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/50 group-hover:via-black/15 transition-all duration-300" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl text-primary-foreground font-bold">
                      {category.name}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm">
                    {category.description}
                  </p>
                  <div className="mt-3 text-secondary font-semibold text-sm group-hover:underline">
                    Découvrir →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
