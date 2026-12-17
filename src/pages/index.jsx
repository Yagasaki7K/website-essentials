import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import HomeDetails from "@/components/HomeDetails";
import NavigationDetails from "@/components/NavigationDetails";
import SidebarMenuDetails from "@/components/SidebarMenuDetails";
import itemsImported from "@/pages/api/items";
import { useFavorites } from "@/utils/favorites";

export default function Home() {
	const [activeCategory, setActiveCategory] = useState("home");
	const [searchQuery, setSearchQuery] = useState("");
	const { favorites, isFavorite, toggleFavorite } = useFavorites();
	const items = useMemo(() => [...itemsImported].sort((a, b) => a.id.localeCompare(b.id)), []);

	const filteredItems = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();

		return items.filter((item) => {
			const matchesCategory =
				activeCategory === "home" || (activeCategory === "favorites" ? favorites.includes(item.id) : item.categories?.includes(activeCategory));
			const matchesSearch = query === "" || item.name?.toLowerCase().includes(query) || item.corporation?.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		});
	}, [activeCategory, favorites, items, searchQuery]);

	function handleSearch(event) {
		setSearchQuery(event.target.value);
	}

	function getItemsFromSpecificArray(selectedCategories) {
		setActiveCategory(selectedCategories);
	}

	function resetToHome() {
		setActiveCategory("home");
		setSearchQuery("");
	}

	function handleToggleFavorite(item) {
		const wasFavorite = isFavorite(item.id);
		toggleFavorite(item.id);
		toast.success(wasFavorite ? `${item.name} removed from favorites` : `${item.name} added to favorites`);
	}

	const router = useRouter();
	const uwuUrl = router.asPath;
	const [uwu, setUwu] = useState(false);

	useEffect(() => {
		if (uwuUrl !== undefined && uwuUrl !== null) {
			if (uwuUrl.includes("uwu=true")) {
				setUwu(true);
			} else {
				setUwu(false);
			}
		}
	}, [uwuUrl]);

	// Função para obter informações de CPU
	function getCPUInfo() {
		if (typeof navigator === "undefined") return null;
		return navigator.hardwareConcurrency || null;
	}

	function getMemoryInfo() {
		if (typeof performance === "undefined" || !("memory" in performance)) return null;

		const memory = performance.memory;
		const totalHeapMB = Number((memory.totalJSHeapSize / 1024 / 1024).toFixed(2));
		const usedHeapMB = Number((memory.usedJSHeapSize / 1024 / 1024).toFixed(2));
		const heapLimitMB = Number((memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2));

		return { totalHeapMB, usedHeapMB, heapLimitMB };
	}

	function estimateDeviceMemory() {
		if (typeof navigator === "undefined") return { cores: null, estimatedRAM: null };

		const cores = getCPUInfo();

		if (navigator.deviceMemory) {
			return { cores, estimatedRAM: Math.floor(navigator.deviceMemory) };
		}

		const memoryInfo = getMemoryInfo();

		if (memoryInfo) {
			const { heapLimitMB } = memoryInfo;
			return { cores, estimatedRAM: Math.floor(heapLimitMB / 1024) };
		}

		return { cores, estimatedRAM: null };
	}

	function hasHardwareAcceleration() {
		if (typeof document === "undefined") return true;

		try {
			const canvas = document.createElement("canvas");
			const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
			return !!gl;
		} catch (error) {
			return false;
		}
	}

	function shouldDisableCardAnimation(info) {
		if (typeof window === "undefined") return false;

		const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const hasLowMemory = typeof info?.estimatedRAM === "number" ? info.estimatedRAM <= 8 : false;
		const hardwareDisabled = !hasHardwareAcceleration();

		return prefersReducedMotion || hasLowMemory || hardwareDisabled;
	}

	const [deviceInfo, setDeviceInfo] = useState({ cores: null, estimatedRAM: null });
	const [enableAnimatedHover, setEnableAnimatedHover] = useState(false);

	useEffect(() => {
		const info = estimateDeviceMemory();
		setDeviceInfo(info);

		const disableAnimations = shouldDisableCardAnimation(info);
		setEnableAnimatedHover(!disableAnimations);
	}, []);

	const showBallAnimation = deviceInfo?.estimatedRAM > 12;

	function handleCardPointerMove(event) {
		const card = event.currentTarget;
		const rect = card.getBoundingClientRect();

		const x = (event.clientX - rect.left) / rect.width - 0.5;
		const y = (event.clientY - rect.top) / rect.height - 0.5;

		card.style.setProperty("--pointer-x", x.toFixed(3));
		card.style.setProperty("--pointer-y", y.toFixed(3));
		card.style.setProperty("--glow-opacity", "0.75");
	}

	function resetCardPointer(event) {
		const card = event.currentTarget;
		card.style.setProperty("--pointer-x", 0);
		card.style.setProperty("--pointer-y", 0);
		card.style.setProperty("--glow-opacity", "0");
	}

	return (
		<HomeDetails>
			{showBallAnimation ? (
				<>
					<div className="ball"></div>
					<div
						className="ball"
						style={{
							"--delay": "-12s",
							"--size": "0.35",
							"--speed": "25s",
						}}
					></div>
					<div
						className="ball"
						style={{
							"--delay": "-10s",
							"--size": "0.3",
							"--speed": "15s",
						}}
					></div>
				</>
			) : null}

			<NavigationDetails>
				<a
					href="/"
					onClick={(e) => {
						e.preventDefault();
						resetToHome();
					}}
				>
					{uwu ? <img src="/uwu.png" alt="Uwueb Essentials" /> : <img src="/Logo.png" alt="Web Essentials" />}
				</a>

				<div className="search">
					<input type="text" placeholder="Which software are you looking for?" value={searchQuery} onChange={handleSearch} />
				</div>

				<div className="navItems">
					<a href="https://github.com/Yagasaki7K/website-essentials" target="_blank" rel="noopener">
						<i className="uil uil-github-alt"></i>
					</a>

					<a href="https://www.paypal.com/donate?business=BGK9ZCFE6G4C8&no_recurring=0&currency_code=BRL" target="_blank" rel="noopener">
						<i className="uil uil-paypal"></i>
					</a>
				</div>
			</NavigationDetails>

			<div className="container">
				<SidebarMenuDetails>
					<ul>
						<li className={activeCategory === "home" ? "active" : ""} onClick={() => resetToHome()}>
							<i className="uil uil-estate"></i> Home
						</li>
						<li
							className={activeCategory === "favorites" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("favorites");
							}}
						>
							<i className="uil uil-heart"></i> Favorites{favorites.length > 0 ? ` (${favorites.length})` : ""}
						</li>
						<li
							className={activeCategory === "backup" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("backup");
							}}
						>
							<i className="uil uil-cloud"></i> Backup / Cloud
						</li>
						<li
							className={activeCategory === "communication" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("communication");
							}}
						>
							<i className="uil uil-comments"></i> Communication
						</li>
						<li
							className={activeCategory === "development" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("development");
							}}
						>
							<i className="uil uil-brackets-curly"></i> Development
						</li>
						<li
							className={activeCategory === "entertainment" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("entertainment");
							}}
						>
							<i className="uil uil-film"></i> Entertainment
						</li>
						<li
							className={activeCategory === "browser" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("browser");
							}}
						>
							<i className="uil uil-browser"></i> Browsers
						</li>
						<li
							className={activeCategory === "system" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("system");
							}}
						>
							<i className="uil uil-desktop"></i> Operational Systems
						</li>
						<li
							className={activeCategory === "utility" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("utility");
							}}
						>
							<i className="uil uil-illustration"></i> Utilities
						</li>
						<li
							className={activeCategory === "extension" ? "active" : ""}
							onClick={() => {
								getItemsFromSpecificArray("extension");
							}}
						>
							<i className="uil uil-flask"></i> Extensions
						</li>
						<hr />
						<li className="page">
							<a href="/download">Batch Download</a>
						</li>
						<li className="page">
							<a href="/password">Password Generator</a>
						</li>
						<hr />
						<p>v26.12</p>
						<p>Developed by Yagasaki7K.</p>
					</ul>
				</SidebarMenuDetails>

				<div className="content">
					{activeCategory === "favorites" && filteredItems.length === 0 ? (
						<div className="emptyFavorites">
							<i className="uil uil-heart"></i>
							<h3>No favorites yet</h3>
							<p>Use the heart on a software card to save it here.</p>
							<button type="button" onClick={resetToHome}>
								Browse software
							</button>
						</div>
					) : (
						<div className="content-cards">
							{filteredItems.map((item) => (
								<div className="columnDetails" key={item.id}>
									<div
										className={`cardDetails ${enableAnimatedHover ? "animated-hover" : "static-hover"}`}
										onMouseMove={enableAnimatedHover ? handleCardPointerMove : undefined}
										onMouseLeave={enableAnimatedHover ? resetCardPointer : undefined}
									>
										<button
											type="button"
											className={`favoriteButton ${isFavorite(item.id) ? "active" : ""}`}
											aria-label={isFavorite(item.id) ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
											aria-pressed={isFavorite(item.id)}
											title={isFavorite(item.id) ? "Remove from favorites" : "Add to favorites"}
											onClick={() => handleToggleFavorite(item)}
										>
											<i className="uil uil-heart"></i>
										</button>
										<a href={item.url} target="_blank" rel="noopener" className="cardLink">
											<div className="cardGlow" aria-hidden="true">
												<img src={item.img} alt="" />
											</div>
											<img src={item.img} className="item-image" width={64} height={64} alt={item.name} />
											<h3>{item.name}</h3>
											<h4>{item.corporation}</h4>
											{item?.browser ? <img src={item?.browser} width={20} height={20} alt={item.name} /> : null}
										</a>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</HomeDetails>
	);
}
