// src/components/ListingCard.tsx
import { PropertyProps } from "@/interfaces";

const ListingCard = ({ name, address, rating, category, price, offers, image, discount }: PropertyProps) => {
  return (
    <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-200">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4 space-y-2">
        <h2 className="text-xl font-semibold text-orange-600">{name}</h2>
        <p className="text-sm text-gray-500">
          {address.city}, {address.state}, {address.country}
        </p>
        <p className="text-sm text-yellow-600">⭐ {rating}</p>
        <div className="flex gap-2 flex-wrap">
          {category.map((cat, index) => (
            <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">{cat}</span>
          ))}
        </div>
        <p className="text-lg font-bold text-gray-800">${price.toLocaleString()}</p>
        <div className="text-xs text-gray-600">
          🛏 {offers.bed} &nbsp; 🚿 {offers.shower} &nbsp; 👥 {offers.occupants}
        </div>
        {discount && <p className="text-sm text-red-500">Discount: {discount}</p>}
      </div>
    </div>
  );
};

export default ListingCard;
