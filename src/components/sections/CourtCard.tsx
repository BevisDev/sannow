import Image from "next/image";
import { FaHeart, FaMapMarkerAlt, FaStar } from "react-icons/fa";

type CourtCardProps = {
  court: any;
  onBook?: (id: string) => void;
  onDetails?: (id: string) => void;
};

const CourtCard = ({ court }) => {
  return (
    <section
      className={`group rounded-2xl overflow-hidden border bg-white shadow-sm hover:shadow-md transition ${className}`}
      role="article"
      aria-label={`Sân ${name}`}
    >
      {/* Top image */}
      <div className="relative aspect-[16/9]">
        <Image
          src="url"
          alt="image"
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
          priority={false}
        />
        <button
          aria-label={fav ? "Bỏ yêu thích" : "Thêm yêu thích"}
          onClick={() => setFav((v) => !v)}
          className="absolute right-3 top-3 inline-flex items-center justify-center rounded-full bg-white/90 p-2 shadow hover:bg-white"
        >
          {fav ? <FaHeart className="text-rose-500" /> : <FaRegHeart />}
        </button>

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${sportBadge}`}
        >
          {sport.charAt(0).toUpperCase() + sport.slice(1)}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-gray-900 line-clamp-1">
              {name}
            </h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
              <FaMapMarkerAlt />
              <span className="line-clamp-1">
                {location}
                {typeof distanceKm === "number"
                  ? ` • ${distanceKm.toFixed(1)} km`
                  : ""}
              </span>
            </div>
          </div>

          {typeof rating === "number" && (
            <div className="shrink-0 text-right">
              <div className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1 text-sm font-medium text-yellow-700">
                <FaStar />
                <span>{rating.toFixed(1)}</span>
              </div>
              {typeof reviewCount === "number" && (
                <div className="mt-1 text-xs text-gray-500">
                  {reviewCount} đánh giá
                </div>
              )}
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <span className="rounded-md bg-gray-50 px-2 py-1">
            Giá: {fmtPrice(pricePerHour)}
          </span>
          {surface && (
            <span className="rounded-md bg-gray-50 px-2 py-1">
              Mặt sân: {surface}
            </span>
          )}
        </div>

        {/* Time slots */}
        {slots.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {slots.slice(0, 6).map((s, i) => (
              <span
                key={i}
                className={`rounded-md px-2 py-1 text-xs font-medium ${
                  s.available
                    ? "bg-green-50 text-green-700 ring-1 ring-inset ring-green-200"
                    : "bg-gray-100 text-gray-400 line-through"
                }`}
              >
                {s.label}
              </span>
            ))}
            {slots.length > 6 && (
              <span className="rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600">
                +{slots.length - 6} nữa
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => onBook?.(id)}
            className="inline-flex w-full items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Đặt sân
          </button>
          <button
            onClick={() => onDetails?.(id)}
            className="inline-flex w-full items-center justify-center rounded-lg border px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Chi tiết
          </button>
        </div>
      </div>
    </section>
  );
};

export default CourtCard;
