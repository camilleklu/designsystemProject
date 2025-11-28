import React, { useState } from "react";
import CommonsButton from "../components/commons/CommonsButton";
import ImageGallery from "../components/commons/CommonsImageGallery";
import CommonsSelections from "../components/commons/CommonsSelections";
import CommonsProductThumbnail from "../components/commons/CommonsProductThumnail";
import { productsMock } from "../data/mock/productsMock";
import CommonsProductCart from "../components/commons/CommonsProductCart";

const StyleGuide = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [selected, setSelected] = useState("buttons");

  const handleSubmit = (e) => {
    e?.preventDefault();
    alert(`Formulaire soumis!\nNom: ${name}\nEmail: ${email}`);
  };

  const sampleImages = productsMock.slice(0, 3).map((p, i) => ({
    src: p.images[0].src,
    alt: p.images[0].alt || `${p.title} image ${i + 1}`,
  }));

  // Section renderers
  const ButtonsSection = () => (
    <div className="ds-card shadow-ds">
      <div className="ds-card-header">
        <h2 className="text-xl">Boutons</h2>
        <span className="ds-badge">Interactif</span>
      </div>
      <div className="ds-card-body">
        <p className="mb-4 text-sm text-muted-foreground">
          Utilisez `CommonsButton` pour tous les call-to-actions.
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <CommonsButton>Principal</CommonsButton>
          <CommonsButton isLarge>Large</CommonsButton>
          <CommonsButton>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Avec icône
          </CommonsButton>
          <CommonsButton disabled>Désactivé</CommonsButton>
          <CommonsButton variant="secondary">Secondaire</CommonsButton>
        </div>
      </div>
    </div>
  );

  const FormSection = () => (
    <div className="ds-card">
      <div className="ds-card-header">
        <h3 className="text-lg">Formulaire</h3>
        <span className="ds-badge">Exemple</span>
      </div>
      <form className="ds-card-body space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="ds-label">
            Nom complet
          </label>
          <input
            id="name"
            className="ds-input"
            placeholder="Entrez votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email" className="ds-label">
            Adresse email
          </label>
          <input
            id="email"
            type="email"
            className="ds-input"
            placeholder="email@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="message" className="ds-label">
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="ds-input"
            placeholder="Votre message..."
          />
        </div>
        <div className="flex gap-3">
          <CommonsButton type="submit">Envoyer</CommonsButton>
          <CommonsButton
            variant="secondary"
            type="button"
            onClick={() => {
              setName("");
              setEmail("");
            }}
          >
            Annuler
          </CommonsButton>
        </div>
      </form>
    </div>
  );

  const PaletteSection = () => (
    <div className="ds-card">
      <div className="ds-card-header">
        <h3 className="text-lg">Palette de couleurs</h3>
      </div>
      <div className="ds-card-body">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="w-full h-20 rounded-ds mb-2 bg-primary" />
            <p className="text-xs font-medium">Primary</p>
          </div>
          <div className="text-center">
            <div className="w-full h-20 rounded-ds mb-2 bg-secondary" />
            <p className="text-xs font-medium">Secondary</p>
          </div>
          <div className="text-center">
            <div className="w-full h-20 rounded-ds mb-2 bg-tertiary" />
            <p className="text-xs font-medium">Tertiary</p>
          </div>
          <div className="text-center">
            <div className="w-full h-20 rounded-ds mb-2 bg-surface border border-border" />
            <p className="text-xs font-medium">Surface</p>
          </div>
        </div>
      </div>
    </div>
  );

  const GallerySection = () => (
    <div className="ds-card">
      <div className="ds-card-header">
        <h3 className="text-lg">Galerie</h3>
      </div>
      <div className="ds-card-body">
        <ImageGallery images={sampleImages} />
      </div>
    </div>
  );

  const SelectionsSection = () => (
    <div className="ds-card">
      <div className="ds-card-header">
        <h3 className="text-lg">Sélections</h3>
      </div>
      <div className="ds-card-body">
        <CommonsSelections options={["Option A", "Option B", "C"]}>
          Filtres
        </CommonsSelections>
      </div>
    </div>
  );

  const ThumbsSection = () => (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Exemples de vignettes produits
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {productsMock.slice(0, 6).map((p) => (
          <CommonsProductThumbnail key={p.id} product={p} />
        ))}
      </div>
    </div>
  );

  const ProductCartSection = () => (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Exemples de produits dand le panier
      </h2>
      <div className="grid grid-cols-1 gap-6">
        {productsMock.slice(0, 2).map((p) => (
          <CommonsProductCart key={p.id} product={p} />
        ))}
      </div>
    </div>
  );

  const sections = [
    { id: "buttons", label: "Boutons", node: <ButtonsSection /> },
    { id: "form", label: "Formulaire", node: <FormSection /> },
    { id: "palette", label: "Palette de couleurs", node: <PaletteSection /> },
    { id: "gallery", label: "Galerie", node: <GallerySection /> },
    { id: "selections", label: "Sélections", node: <SelectionsSection /> },
    { id: "thumbs", label: "Vignettes produit", node: <ThumbsSection /> },
    { id: "cart", label: "Produits du panier", node: <ProductCartSection /> },
  ];

  return (
    <div className="min-h-screen bg-surface ds-p-lg">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold text-primary">Design System</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sélectionnez une rubrique pour afficher uniquement le composant
            correspondant.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sidebar - 1/3 */}
          <aside className="md:col-span-1">
            <div className="ds-card sticky top-8">
              <div className="ds-card-header">
                <h3 className="text-lg">Rubriques</h3>
              </div>
              <div className="ds-card-body space-y-2">
                {sections.map((s) => {
                  const active = selected === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelected(s.id)}
                      className={`w-full text-left ds-p-sm rounded-md transition-colors ${
                        active
                          ? "bg-secondary text-primary-foreground"
                          : "bg-white hover:bg-muted"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Content - 2/3 */}
          <main className="md:col-span-2">
            {/* Render only the selected section */}
            <div className="space-y-6">
              {sections
                .filter((s) => s.id === selected)
                .map((s) => (
                  <div key={s.id}>{s.node}</div>
                ))}
            </div>
          </main>
        </div>

        <footer className="text-center text-sm text-muted-foreground mt-8">
          Design System — exemples d'utilisation
        </footer>
      </div>
    </div>
  );
};

export default StyleGuide;
