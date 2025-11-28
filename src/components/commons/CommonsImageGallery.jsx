const ImageGallery = ({ images = [], className = "" }) => {
  return (
    <div
      className={`mx-auto ds-mt ds-p-sm max-w-2xl lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-8 ${className}`}
    >
      {images.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt || `Image ${index + 1}`}
          className={`aspect-3/4 size-full object-cover ${
            index === images.length - 1
              ? "sm:rounded-md lg:aspect-3/4"
              : "rounded-md max-lg:hidden"
          }`}
        />
      ))}
    </div>
  );
};

export default ImageGallery;
