import installers from "@/data/installers.json";

export function getInstaller(item) {
	return installers[item.id] || {};
}

export function hasWinget(item) {
	return Boolean(getInstaller(item).winget);
}

export function hasApt(item) {
	return Boolean(getInstaller(item).apt);
}

function escapeCmdText(text) {
	return String(text)
		.replace(/%/g, "%%")
		.replace(/\^/g, "^^")
		.replace(/&/g, "^&")
		.replace(/\|/g, "^|")
		.replace(/</g, "^<")
		.replace(/>/g, "^>")
		.replace(/\(/g, "^(")
		.replace(/\)/g, "^)")
		.replace(/"/g, "");
}

function formatScriptDate(date) {
	const pad = (value) => String(value).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function buildWindowsScript(items, date = new Date()) {
	const selectedItems = items.filter(hasWinget);
	const total = selectedItems.length;
	const lines = [
		"@echo off",
		"chcp 65001 >nul",
		"title Web Essentials - Reinstalar programas",
		`:: Gerado pelo Web Essentials em ${formatScriptDate(date)} - ${total} programa(s).`,
		":: Depois de formatar: dois cliques neste arquivo. Cada programa vem do site do fabricante, pelo winget.",
		"echo.",
		`echo Web Essentials: reinstalando ${total} programa^(s^) pelo winget.`,
		"echo.",
		"where winget >nul 2>nul",
		"if errorlevel 1 (",
		'  echo Este Windows ainda nao tem o winget. A Microsoft Store vai abrir no "Instalador de Aplicativo":',
		"  echo instale ou atualize, feche a Store e abra este arquivo de novo.",
		'  start "" "ms-windows-store://pdp/?productid=9NBLGGH4NNS1"',
		"  pause",
		"  exit /b 1",
		")",
		"set FALHAS=",
	];

	selectedItems.forEach((item, index) => {
		const name = escapeCmdText(item.name);
		const wingetId = getInstaller(item).winget;

		lines.push(
			"echo.",
			`echo [${index + 1}/${total}] ${name}`,
			`winget install --id ${wingetId} -e --source winget --silent --accept-package-agreements --accept-source-agreements`,
			`if %errorlevel% neq 0 if %errorlevel% neq -1978335189 if %errorlevel% neq -1978335135 set FALHAS=%FALHAS% "${name}"`,
		);
	});

	lines.push(
		"echo.",
		"if defined FALHAS (echo Nao instalaram: %FALHAS%) else (echo Pronto: todos os programas foram instalados.)",
		"pause",
		"",
	);

	return lines.join("\r\n");
}

export function buildLinuxCommand(items) {
	const packages = [...new Set(items.filter(hasApt).map((item) => getInstaller(item).apt))].filter((packageName) => /^[a-z0-9][a-z0-9+.-]*$/.test(packageName));

	if (packages.length === 0) return "";

	return `sudo apt-get update && sudo apt-get install -y ${packages.join(" ")}`;
}

export function downloadTextFile(filename, content, type = "text/plain;charset=utf-8") {
	const blob = new Blob([content], { type });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
