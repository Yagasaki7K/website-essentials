import { useEffect, useState } from "react";

export const FAVORITES_STORAGE_KEY = "web-essentials:favorites";

export function getFavorites() {
	if (typeof window === "undefined") return [];

	try {
		const favorites = JSON.parse(window.localStorage.getItem(FAVORITES_STORAGE_KEY));
		return Array.isArray(favorites) ? favorites.filter((id) => typeof id === "string") : [];
	} catch {
		return [];
	}
}

export function saveFavorites(favorites) {
	if (typeof window === "undefined") return;

	try {
		window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
	} catch {
		// Favorites are a convenience feature; failing to persist them should not break the page.
	}
}

export function useFavorites() {
	const [favorites, setFavorites] = useState([]);

	useEffect(() => {
		setFavorites(getFavorites());
	}, []);

	function toggleFavorite(id) {
		setFavorites((currentFavorites) => {
			const nextFavorites = currentFavorites.includes(id) ? currentFavorites.filter((favoriteId) => favoriteId !== id) : [...currentFavorites, id];
			saveFavorites(nextFavorites);
			return nextFavorites;
		});
	}

	return {
		favorites,
		isFavorite: (id) => favorites.includes(id),
		toggleFavorite,
	};
}
