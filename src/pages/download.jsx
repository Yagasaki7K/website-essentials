import { useMemo, useState } from "react";
import { toast } from "sonner";
import DownloadDetails from "@/components/DownloadDetails";
import NavigationAlt from "@/components/NavigationAlt";
import itemsImported from "@/pages/api/items";
import { useFavorites } from "@/utils/favorites";
import { buildLinuxCommand, buildWindowsScript, downloadTextFile, getInstaller, hasApt, hasWinget } from "@/utils/installers";

const categoryLabels = {
	backup: "Backup / Cloud",
	communication: "Communication",
	development: "Development",
	entertainment: "Entertainment",
	browser: "Browsers",
	system: "Operational Systems",
	utility: "Utilities",
	extension: "Extensions",
};

export default function Download() {
	const [operatingSystem, setOperatingSystem] = useState("windows");
	const [searchQuery, setSearchQuery] = useState("");
	const [activeCategory, setActiveCategory] = useState("all");
	const [selectedBySystem, setSelectedBySystem] = useState({ windows: [], linux: [] });
	const { favorites, isFavorite } = useFavorites();

	const items = useMemo(() => [...itemsImported].sort((a, b) => a.name.localeCompare(b.name)), []);
	const availableItems = useMemo(() => items.filter((item) => (operatingSystem === "windows" ? hasWinget(item) : hasApt(item))), [items, operatingSystem]);
	const categories = useMemo(() => [...new Set(availableItems.map((item) => item.categories))].sort(), [availableItems]);

	const filteredItems = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();

		return availableItems.filter((item) => {
			const installer = getInstaller(item);
			const packageName = operatingSystem === "windows" ? installer.winget : installer.apt;
			const matchesCategory = activeCategory === "all" || item.categories === activeCategory;
			const matchesSearch =
				query === "" ||
				item.name.toLowerCase().includes(query) ||
				item.corporation.toLowerCase().includes(query) ||
				packageName?.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		});
	}, [activeCategory, availableItems, operatingSystem, searchQuery]);

	const selectedIds = selectedBySystem[operatingSystem];
	const selectedItems = useMemo(() => availableItems.filter((item) => selectedIds.includes(item.id)), [availableItems, selectedIds]);
	const linuxCommand = useMemo(() => buildLinuxCommand(selectedItems), [selectedItems]);

	function changeOperatingSystem(system) {
		setOperatingSystem(system);
		setActiveCategory("all");
		setSearchQuery("");
	}

	function toggleSelected(id) {
		setSelectedBySystem((currentSelection) => {
			const currentIds = currentSelection[operatingSystem];
			const nextIds = currentIds.includes(id) ? currentIds.filter((selectedId) => selectedId !== id) : [...currentIds, id];

			return { ...currentSelection, [operatingSystem]: nextIds };
		});
	}

	function selectVisibleItems() {
		setSelectedBySystem((currentSelection) => ({
			...currentSelection,
			[operatingSystem]: [...new Set([...currentSelection[operatingSystem], ...filteredItems.map((item) => item.id)])],
		}));
	}

	function selectFavoriteItems() {
		const favoriteItems = availableItems.filter((item) => favorites.includes(item.id));

		if (favoriteItems.length === 0) {
			toast.info(operatingSystem === "windows" ? "No favorites available via winget" : "No favorites available via apt-get");
			return;
		}

		setSelectedBySystem((currentSelection) => ({
			...currentSelection,
			[operatingSystem]: [...new Set([...currentSelection[operatingSystem], ...favoriteItems.map((item) => item.id)])],
		}));
		toast.success(`${favoriteItems.length} favorite(s) selected`);
	}

	function clearSelection() {
		setSelectedBySystem((currentSelection) => ({ ...currentSelection, [operatingSystem]: [] }));
	}

	function createWindowsScript() {
		downloadTextFile("web-essentials-install.cmd", buildWindowsScript(selectedItems));
		toast.success("Windows installer script created");
	}

	async function copyLinuxCommand() {
		try {
			await navigator.clipboard.writeText(linuxCommand);
		} catch {
			const textarea = document.createElement("textarea");
			textarea.value = linuxCommand;
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand("copy");
			textarea.remove();
		}

		toast.success("Linux command copied to clipboard");
	}

	return (
		<>
			<NavigationAlt />
			<DownloadDetails>
				<div className="header">
					<h1>Batch Download</h1>
					<p>Select the software you want and install everything at once after formatting your computer.</p>
				</div>

				<div className="tabs" role="tablist" aria-label="Operating system">
					<button type="button" role="tab" aria-selected={operatingSystem === "windows"} className={operatingSystem === "windows" ? "active" : ""} onClick={() => changeOperatingSystem("windows")}>
						<i className="uil uil-windows"></i> Windows
					</button>
					<button type="button" role="tab" aria-selected={operatingSystem === "linux"} className={operatingSystem === "linux" ? "active" : ""} onClick={() => changeOperatingSystem("linux")}>
						<i className="uil uil-linux"></i> Linux
					</button>
				</div>

				<div className="toolbar">
					<div className="search">
						<input type="text" placeholder="Which software are you looking for?" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
					</div>

					<select value={activeCategory} onChange={(event) => setActiveCategory(event.target.value)} aria-label="Category">
						<option value="all">All categories</option>
						{categories.map((category) => (
							<option value={category} key={category}>
								{categoryLabels[category] || category}
							</option>
						))}
					</select>

					<div className="actions">
						<button type="button" onClick={selectVisibleItems} disabled={filteredItems.length === 0}>
							<i className="uil uil-check-square"></i> Select visible
						</button>
						<button type="button" onClick={selectFavoriteItems}>
							<i className="uil uil-heart"></i> Select favorites
						</button>
						<button type="button" onClick={clearSelection} disabled={selectedItems.length === 0}>
							<i className="uil uil-times"></i> Clear
						</button>
					</div>
				</div>

				{filteredItems.length === 0 ? (
					<div className="emptyState">
						<i className="uil uil-search"></i>
						<h3>No software found</h3>
						<p>{operatingSystem === "windows" ? "Try another search or category for winget packages." : "Try another search or category for apt-get packages."}</p>
					</div>
				) : (
					<div className="softwareGrid">
						{filteredItems.map((item) => {
							const installer = getInstaller(item);
							const packageName = operatingSystem === "windows" ? installer.winget : installer.apt;
							const selected = selectedIds.includes(item.id);

							return (
								<label className={`softwareCard ${selected ? "selected" : ""}`} key={item.id}>
									<input type="checkbox" checked={selected} onChange={() => toggleSelected(item.id)} aria-label={`Select ${item.name}`} />
									<img src={item.img} width={56} height={56} alt={item.name} />
									<div className="softwareInfo">
										<h3>{item.name}</h3>
										<h4>{item.corporation}</h4>
										<code>{packageName}</code>
										{isFavorite(item.id) ? (
											<span className="favoriteMark">
												<i className="uil uil-heart"></i> Favorite
											</span>
										) : null}
									</div>
								</label>
							);
						})}
					</div>
				)}

				<div className="summary">
					<div className="summaryRow">
						<p>
							{selectedItems.length} software selected <span>· {availableItems.length} available for {operatingSystem === "windows" ? "Windows via winget" : "Linux via apt-get"}</span>
						</p>

						{operatingSystem === "windows" ? (
							<button type="button" onClick={createWindowsScript} disabled={selectedItems.length === 0}>
								<i className="uil uil-download-alt"></i> Create .cmd installer
							</button>
						) : (
							<button type="button" onClick={copyLinuxCommand} disabled={selectedItems.length === 0}>
								<i className="uil uil-copy"></i> Copy apt-get command
							</button>
						)}
					</div>

					{operatingSystem === "linux" && linuxCommand ? <textarea className="commandPreview" value={linuxCommand} readOnly rows={3} aria-label="Linux install command" /> : null}
				</div>
			</DownloadDetails>
		</>
	);
}
